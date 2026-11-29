export default function EngineeringStatement() {
  const words = "Your team should own the product. Your infrastructure should make that easier.".split(" ");
  return <section className="engineering-statement" aria-label="Our approach"><div className="site-container"><p className="section-kicker">Our approach</p><p className="statement-copy heading-1">{words.map((word,index)=><span key={index} data-word-reveal>{word}{' '}</span>)}</p><p className="body-3 statement-detail">We connect cloud architecture, deployment and day to day operations, so your engineers can keep moving.</p></div></section>;
}
