"""Prepare static launch files locally only. No deployment or remote configuration."""
from pathlib import Path
from html import escape
import json,re,sys
from candidate import build

def stage(out,settings):
    required=('controller','privacy_contact','transfer_safeguards','host','origin')
    if not all(isinstance(settings.get(k),str) and settings[k].strip() for k in required):
        raise ValueError('Missing controller, privacy contact, transfer safeguards, host or origin')
    if not re.fullmatch(r'https://[a-z0-9.-]+(?:/[a-zA-Z0-9_-]+)*/',settings['origin']):
        raise ValueError('Expected an HTTPS base ending with /')
    if settings.get('notice_approved') is not True:
        raise ValueError('Privacy notice awaiting approval')
    build(out)
    def edit(name,old,new):
        path=out/name
        text=path.read_text()
        if old not in text: raise ValueError(f'{name} template changed')
        path.write_text(text.replace(old,new))
    origin=settings['origin']
    for path in [*out.glob('*.html'),out/'sitemap.xml']:
        source=path.read_text().replace('https://josephthomasnolan6-collab.github.io/Upcrest/',origin)
        path.write_text(source.replace('<meta name="robots" content="noindex,nofollow">',''))
    for path in out.glob('service-*.html'):
        edit(path.name,'Use fictional details in this preview.','Please leave out passwords and customer records.')
    brief=out/'brief.html'
    brief.write_text(re.sub(r'<strong>Review mode.*?records\.', '''Do not include credentials, sensitive data or customer records.
              <a class="textLink" href="faq.html#data" target="_blank" rel="noopener">How we handle your data ↗</a>''',brief.read_text(),flags=re.S))
    edit('brief.html','Explore the three-step Upcrest project brief with a fictional example. Review mode only. No enquiries are sent.','Prepare, review and submit a project enquiry to Upcrest.')
    edit('brief.html','Free quote preview','Free quote')
    edit('brief.html','Simulate sending','Send enquiry')
    edit('brief.html','A live submission would go','Your enquiry goes')
    edit('brief.html','class="wide example"','class="wide example" hidden')
    edit('site.js','$(".example").hidden = step !== 0','$(".example").hidden = true')
    edit('site.js','Enter a fictional name.','Enter your name.')
    edit('site.js','Enter a sample email address.','Enter your email address.')
    edit('brief.html',"connect-src 'none'","connect-src https://formspree.io/f/xkjbjlbz")
    faq=out/'faq.html'
    notice=faq.read_text()
    start=notice.index('<p><strong>Proposed live enquiry policy')
    end=notice.index('</details>',start)
    text=notice[start:notice.index('Controller identity,',start)]
    text=text.replace('Proposed live enquiry policy · review only','Enquiry privacy notice').replace('would use','uses').replace('would receive','receives').replace('proposed basis','basis').replace('We propose removing','We remove').replace('would be retained','are retained')
    text+='</p><p>'+escape(settings['controller'])+' is the controller. Privacy requests and delivery queries: '+escape(settings['privacy_contact'])+'. Hosting: '+escape(settings['host'])+'. '+escape(settings['transfer_safeguards'])+'</p><p>The hosting provider may record requests for security. The enquiry dashboard demo stores fictional data in this tab only.</p>'
    faq.write_text(notice[:start]+text+notice[end:])
    # No link, query parameter or client preference can promote the public review version.
    edit('brief.html','src="review.mjs"','src="submit.mjs"')
    (out/'review.mjs').rename(out/'submit.mjs')
    (out/'submit.mjs').write_text('''import {bindEnquiry} from "./enquiry.mjs"
if (location.origin === new URL('''+json.dumps(origin)+''').origin) bindEnquiry(window.fetch.bind(window),false)
''')

if __name__=='__main__':
    stage(Path(sys.argv[1]),json.loads(Path(sys.argv[2]).read_text()))
