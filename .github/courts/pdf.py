# the tables and the text of one court PDF, as JSON
import json,sys
import pdfplumber
rows,text=[],[]
with pdfplumber.open(sys.argv[1]) as p:
    for g in p.pages[:60]:
        text.append(g.extract_text() or '')
        links=[(a.get('uri') or '',a['top'],a['bottom']) for a in g.hyperlinks]
        for t in g.find_tables():
            for r,c in zip(t.rows,t.extract()):
                c=[x or '' for x in c]
                if not any('webex' in x for x in c):   # the address may only be behind the words
                    u=[a for a,y0,y1 in links if 'webex' in a and r.bbox[1]-2<=(y0+y1)/2<=r.bbox[3]+2]
                    if len(set(u))==1:c.append(u[0])
                rows.append(c)
print(json.dumps({'rows':rows,'text':'\n'.join(text)}))
