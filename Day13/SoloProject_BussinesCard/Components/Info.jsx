export default function Info(){
 return(
  <>
  <main className="info-main">
    <img src="./images/images.png" alt="Profile picture" className="profile-picture" />
    <h1> Milos Stankovic </h1>
    <h2> Compliance and anti-fraud associate </h2>
     <a 
      href="https://www.linkedin.com/in/milosst686/" 
      target="_blank" 
      rel="noopener noreferrer"
      >https://www.linkedin.com/in/milosst686/ </a>
    <section className="info-section">
      <button className="email-button"> 
        <img src="./images/email.svg" alt="email icon" />
        <span> Email </span>
      </button>
      <button className="linkedIn-button"> 
        <img src="./images/3536505.png" alt="LinkedIn icon" />
        <span> Linked in </span>
      </button>
    </section>
  </main>
  </>
 )
}