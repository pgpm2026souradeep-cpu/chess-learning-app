# local server that applies the _headers file, like the hosts do
import http.server,sys,re
R=sys.argv[1];H=[];cur=None
for l in open(R+'/_headers'):
    if l[0]!=' ':cur=l.strip()
    else:k,v=l.strip().split(': ',1);H.append((cur,k,v))
class S(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a):super().__init__(*a,directory=R)
    def end_headers(s):
        for p,k,v in H:
            if p=='/*' or p==s.path:s.send_header(k,v)
        super().end_headers()
    def log_message(s,*a):pass
http.server.ThreadingHTTPServer(('127.0.0.1',8125),S).serve_forever()
