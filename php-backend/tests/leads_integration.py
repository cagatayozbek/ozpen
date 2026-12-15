"""Integration checks against the isolated local PHP/MySQL instance (never production).
Run: python3 php-backend/tests/leads_integration.py
Requires the local DB/socket described in LEADS.md.
"""
import json
import os
import subprocess
import urllib.request
import urllib.error
import uuid

BASE = 'http://127.0.0.1:8080/php-backend'
SOCKET = '/tmp/ozpen-leads-dev.sock'
DB = 'ozpen_leads_dev'

def sql(query):
    return subprocess.check_output(['mariadb', '--socket=' + SOCKET, '-u', 'root', '-N', DB, '-e', query], text=True).strip()

def request(path, data=None, origin='http://localhost:3000', headers=None, raw=None):
    body = raw if raw is not None else (json.dumps(data).encode() if data is not None else None)
    req = urllib.request.Request(BASE + path, data=body, headers={'Content-Type':'application/json', 'Origin':origin, **(headers or {})})
    try:
        with urllib.request.urlopen(req) as response: return response.status, json.loads(response.read())
    except urllib.error.HTTPError as response:
        return response.code, json.loads(response.read())

sql("DELETE FROM lead_rate_limits; DELETE FROM leads WHERE name='Integration <script>test</script>'")
key = str(uuid.uuid4())
payload = dict(request_key=key, name='Integration <script>test</script>', phone='05550000000', district='Çankaya', service='Cam Balkon', note='Integration fixture', page_path='/ankara-cam-balkon?phone=05550000000', privacy_version='2026-11-16', analytics_consent=False, ads_consent=False, attribution={'utm_source':'google','gclid':'test-click'})
code, result = request('/api/leads.php', payload)
assert code == 201 and result['created'] is True, (code, result)
id_ = result['id']
assert len(id_) == 32
code, retry = request('/api/leads.php', payload)
assert code == 200 and retry == dict(success=True, id=id_, created=False)
assert sql(f"SELECT COUNT(*) FROM leads WHERE request_key='{key}'") == '1'
assert sql(f"SELECT page_path FROM leads WHERE id='{id_}'") == '/'
assert sql(f"SELECT attribution FROM leads WHERE id='{id_}'") == '[]'
assert request('/api/leads.php', {**payload,'note':'Different data'})[0] == 409
assert request('/api/leads.php', {**payload,'phone':'abc','request_key':str(uuid.uuid4())})[0] == 422
assert request('/api/leads.php', {**payload,'privacy_version':'','request_key':str(uuid.uuid4())})[0] == 422
assert request('/api/leads.php', {**payload,'name':['bad']})[0] == 422
assert request('/api/leads.php', payload, origin='https://untrusted.invalid')[0] == 403
assert request('/api/leads.php', raw=b'{')[0] == 400
assert request('/api/leads.php')[0] == 405
code, with_source = request('/api/leads.php', {**payload,'request_key':str(uuid.uuid4()), 'analytics_consent':True, 'attribution':{'utm_source':'google','utm_campaign':'pvc-search','gclid':'no-ad-consent','utm_medium':'person@example.com'}})
assert code == 201, (code, with_source)
source = json.loads(sql(f"SELECT attribution FROM leads WHERE id='{with_source['id']}'"))
assert source == {'utm_source':'google','utm_campaign':'pvc-search'}, source
# Three more valid retries reach ten accepted attempts.
for _ in range(3): assert request('/api/leads.php', payload)[0] == 200
assert request('/api/leads.php', payload)[0] == 429

event = dict(event_key=str(uuid.uuid4()),event_name='whatsapp_click',service='Cam Balkon',page_path='/ankara-cam-balkon',analytics_consent=True)
assert request('/api/contact-events.php', event)[0] == 200
assert request('/api/contact-events.php', event)[0] == 200
assert sql(f"SELECT COUNT(*) FROM contact_events WHERE event_key='{event['event_key']}'") == '1'
assert request('/api/contact-events.php', {**event,'analytics_consent':False})[0] == 422
assert request('/api/contact-events.php', {**event,'event_name':'generate_lead'})[0] == 422
# Admin inbox cannot be read anonymously. Disable redirects to avoid the login page.
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args): return None
try:
    urllib.request.build_opener(NoRedirect).open(BASE + '/admin/leads.php')
    raise AssertionError('Anonymous inbox access allowed')
except urllib.error.HTTPError as response:
    assert response.code == 302
# Generate a test-only admin session using the CLI, never a public auth bypass.
session = 'ozpen-test-' + uuid.uuid4().hex
subprocess.check_call(['php','-d','session.save_path=/tmp','-r',f'session_id("{session}");session_start();$_SESSION["admin_logged_in"]=true;$_SESSION["csrf_token"]="integration-token";session_write_close();'])
headers = {'Cookie':f'PHPSESSID={session}'}
with urllib.request.urlopen(urllib.request.Request(BASE + '/admin/leads.php', headers=headers)) as response:
    html = response.read().decode()
    assert '&lt;script&gt;test&lt;/script&gt;' in html
    assert 'Integration <script>test</script>' not in html
from urllib.parse import urlencode
bad = urllib.request.Request(BASE + '/admin/leads.php', data=urlencode(dict(id=id_,status='qualified',csrf='wrong')).encode(), headers=headers)
try:
    urllib.request.urlopen(bad)
    raise AssertionError('CSRF accepted')
except urllib.error.HTTPError as response: assert response.code == 403
valid = urllib.request.Request(BASE + '/admin/leads.php', data=urlencode(dict(id=id_,status='qualified',csrf='integration-token')).encode(), headers=headers)
with urllib.request.urlopen(valid) as response: assert response.status == 200
assert sql(f"SELECT status FROM leads WHERE id='{id_}'") == 'qualified'
# Remove only this test's fixtures and the isolated rate-limit data.
sql(f"DELETE FROM leads WHERE id IN ('{id_}', '{with_source['id']}'); DELETE FROM contact_events WHERE event_key='{event['event_key']}'; DELETE FROM lead_rate_limits")
os.unlink('/tmp/sess_' + session)
print('PASS: persisted leads, idempotency, validation, consent attribution, origin, rate limit, event deduplication, admin auth, XSS escaping and CSRF/status update')
