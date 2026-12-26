"""Regenerate the downloadable assessment using ReportLab."""
from pathlib import Path
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen import canvas

path = Path(__file__).resolve().parents[1] / "public/downloads/aws-review-sample.pdf"
pdf = canvas.Canvas(str(path), pagesize=A4, invariant=1, pageCompression=1)
pdf.setTitle("Sample AWS Infrastructure Review | Anrotex")
pdf.setAuthor("Anrotex IT Systems LLP")
W, H = A4
ink, rust, muted, cream, rule = "#281E18", "#94421E", "#50463D", "#FBF6ED", "#CAB9A7"
left, right = 40, W - 40

def box(x, y, w, h, color):
    pdf.setFillColor(HexColor(color))
    pdf.rect(x, H-y-h, w, h, stroke=0, fill=1)

def line(y):
    box(left, y, right-left, .7, rule)

def text(x, y, value, size=11, color=ink, bold=False, align="left"):
    pdf.setFillColor(HexColor(color))
    pdf.setFont("Helvetica-Bold" if bold else "Helvetica", size)
    draw = pdf.drawRightString if align == "right" else pdf.drawString
    draw(x, H-y, value)

def paragraph(y, value, x=left, width=515, size=11, lead=16, limit=3):
    lines = simpleSplit(value, "Helvetica", size, width)
    assert len(lines) <= limit, value
    for i, s in enumerate(lines):
        text(x, y+i*lead, s, size, muted)

def page(n, title, subject):
    box(0, 0, W, H, cream)
    box(left, 0, 67, 5, rust)
    text(left, 46, "Anrotex", 22, ink, True)
    text(right, 45, "SAMPLE AWS INFRASTRUCTURE REVIEW     /     0%d" % n, 9, rust, True, "right")
    line(62)
    text(left, 98, subject.upper(), 10, rust, True)
    text(left, 137, title, 27, ink, True)
    line(789)
    text(left, 810, "Anrotex IT Systems LLP", 9, muted)
    text(right, 810, "www.anrotex.com/aws-review-preview", 9, rust, True, "right")
    pdf.linkURL("https://www.anrotex.com/aws-review-preview", (345,H-821,right,H-794))

page(1, "Could three smaller servers do the job?", "01   /   Compute costs")
paragraph(165, "A load balancer distributes requests across three EC2 instances. The application uses a database and sends logs to CloudWatch. This example keeps all three instances so one can go offline for maintenance.")
box(left, 216, right-left, 81, ink)
text(56, 242, "Potential monthly reduction in compute charges", 11, cream)
text(56, 278, "US$175.20", 27, "#FFCC96", True)
text(right-17, 277, "Subject to a load and recovery test", 10, cream, False, "right")
text(left, 336, "What the usage shows", 16, ink, True)
paragraph(358, "Over 28 days, the highest five-minute CPU reading was 30%. Memory use reached 2.5 GiB per instance. Check that the sample includes busy periods and background jobs before testing a smaller size.")
for i, (label, units, calc, cost) in enumerate([
        ("Configuration", "Capacity per VM", "Monthly calculation", "Compute"),
        ("Current", "4 vCPUs, 8 GiB", "3 × 730 hours × US$0.20", "US$438.00"),
        ("Proposed", "2 vCPUs, 4 GiB", "3 × 730 hours × US$0.12", "US$262.80")]):
    y = 422 + 34*i
    for x, s in zip((left,146,270,right),(label,units,calc,cost)):
        text(x, y, s, 10, rust if not i else ink, not i or x==right, "right" if x==right else "left")
    line(y+12)
paragraph(528, "These example rates cover compute only. Check actual rates, Savings Plans and reservations before budgeting. Storage, transfer, support, taxes and testing costs are separate.", size=10)
text(left, 590, "What to test before making a change", 16, ink, True)
for i, (label, note) in enumerate([
        ("Match demand", "Replay peak traffic in a test environment. Compare response times, errors, memory, disk and network use with the current size."),
        ("Lose one server", "Take one test instance out of rotation. Verify that the other two can handle the load within the agreed performance limits."),
        ("Decide", "Keep the current size if any check fails. If all checks pass, ask the workload owner to approve a staged rollout with a rollback plan.")]):
    y = 623 + i*55
    text(left, y, label, 11, rust, True)
    paragraph(y, note, x=163, width=390, size=10.5)
pdf.showPage()

page(2, "What to check before the next release", "02   /   Access and recovery")
paragraph(165, "For the same application, check which resources the release pipeline can change and how long it would take to restore the database. Both decisions need evidence from a test.")
for i, (title, evidence, test, result) in enumerate([
    ("Limit what the deployment role can change",
     "Match each permission to a deployment or rollback step. Flag any resources outside this application that the role can change.",
     "Try the narrower permissions in staging. Deploy a version, roll it back and confirm that unrelated resources stay out of reach.",
     "The application owner reviews the release logs and the permission changes before approving a production update."),
    ("Check whether backups meet the recovery target",
     "A backup schedule shows when copies run. Ask for a recent restore record and the agreed limits for downtime and data loss.",
     "Plan a separate restore exercise in an isolated environment. Time the recovery, verify data freshness and check application access.",
     "The service owner compares the measured recovery time and data loss with the agreed limits and records any gaps.")]):
    y = 222+i*212
    line(y)
    text(left, y+30, title, 16, ink, True)
    for j,(label,detail) in enumerate([("Evidence",evidence),("Next test",test),("Approval",result)]):
        text(left, y+58+j*50, label, 11, rust, True)
        paragraph(y+58+j*50, detail, x=143, width=410, size=10.5, lead=15)
line(640)
text(left, 670, "After the review", 16, ink, True)
paragraph(693, "Agree on owners and test dates. Keep the previous configuration ready. After any approved change, compare billed costs and traffic over similar periods. Check whether costs moved to another service.")
paragraph(750, "The US$500 review covers one workload, one account, one primary region and up to 20 agreed resources. The review includes a walkthrough. Implementation, load tests and restores are separate.", size=10)
pdf.showPage()
pdf.save()
