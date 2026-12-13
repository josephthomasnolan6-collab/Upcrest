"""Generate an isolated, network-disabled review bundle. No production switch."""
from pathlib import Path
import re, shutil, sys
root=Path(__file__).resolve().parents[1]
def build(out):
    out=Path(out).resolve()
    if out==root or root in out.parents: raise ValueError("Build outside the source tree")
    out.mkdir(parents=True,exist_ok=False)
    for pattern in ('*.html','*.css','*.js','*.svg','type.woff2','social.png','sitemap.xml','OFL.txt'):
        for src in root.glob(pattern): shutil.copy(src,out)
    for name in ('delivery.mjs','enquiry.mjs'): shutil.copy(root/'_release'/name,out)
    (out/'review.mjs').write_text('''import {bindEnquiry} from "./enquiry.mjs"
bindEnquiry(async () => {
  await new Promise(resolve => setTimeout(resolve, 400))
  return Response.json({ok:true})
}, true)
''')
    page=out/'brief.html'
    html=page.read_text()
    assert "connect-src 'none'" in html and "form-action 'none'" in html
    html=html.replace('</head>','<script type="module" src="review.mjs"></script></head>')
    html=html.replace('<form autocomplete=', '''<input type="text" name="_gotcha" id="fax" autocomplete="off" tabindex="-1" aria-hidden="true" hidden>
          <form autocomplete=''')
    html=html.replace('In a live enquiry, we’d check feasibility and clarify any gaps before quoting the scope, cost\n                and timing. This preview ends here.', '''Check the details above. A live submission would go to Upcrest through Formspree.
                <a class="textLink" href="faq.html#data" target="_blank" rel="noopener">Privacy notice ↗</a>''')
    html=html.replace('</form>', '''</form><p id="receipt" class="wide" role="status" tabindex="-1"></p>''')
    html=html.replace('Edit brief</button>', 'Edit brief</button> <button type="button" class="btn primary" id="send" disabled>Simulate sending</button>')
    assert 'id="send"' in html and 'Privacy notice' in html
    page.write_text(html)
    faq=out/'faq.html'
    faq.write_text(faq.read_text().replace('How do you handle data?</summary>', '''How do you handle data?</summary>
              <p><strong>Proposed live enquiry policy · review only</strong></p>
              <p>Upcrest would use your name, email, service and problem description to assess and respond to your request. Business, website, budget and timing are optional. Without contact details we cannot reply. No marketing or automated decisions.</p>
              <p>For individual customers the proposed basis is steps requested before a contract. For business contacts it is our legitimate interest in answering business enquiries, subject to your right to object. We use proportionate checks to prevent spam.</p>
              <p>Formspree would receive your details for dashboard management and may process technical data in the US. Authorised staff and relevant hosting and email providers may process associated records. Do not send sensitive information or account credentials.</p>
              <p>We propose removing dashboard submissions and notification copies within 21 days of receipt. Only necessary active case notes would be retained separately, for up to 90 days after closure, unless a contract or legal duty requires a separate schedule.</p>
              <p>You may request access, correction, erasure, restriction or portability where applicable, object to processing and complain to your local supervisory authority or Ireland’s Data Protection Commission. Controller identity, privacy contact and international transfer safeguards require approval before launch.</p>'''))
    with (out/'site.css').open('a') as f:
        f.write('\n#editBrief .textLink{color:#ffd0bf} #receipt:empty{display:none} #send{margin:8px 0}\n')
    for f in out.glob('*.html'):
        f.write_text(f.read_text().replace('<title>', '<meta name="robots" content="noindex,nofollow"><title>',1))
if __name__=='__main__': build(sys.argv[1])
