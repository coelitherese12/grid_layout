import './App.css'

// HEADER START
  function Header1and3() {
    return <div className="header1and3"></div>;
  }

  function Header2() {
    return <div className="header2">
      <Header2Content name="Coeli"/>
      <Header2Content name="Brillante"/>
    </div>;
  }

  function Header2Content(props) {
    return <div className="header2content">{props.name}</div>;
  }

  function HeaderMain() {
    return <div className="headerMain">
      <Header1and3 />
      <Header2 />
      <Header1and3 />
    </div>;
  }
// HEADER END



// BODY START
  function Body1() {
    return <div className="body1"></div>;
  }

  function Body2Content() {
    return <div className="body2content"></div>;
  }

  function Body2() {
    return <div className="body2">
      <Body2Content />
      <Body2Content />
    </div>;
  }

  function BodyMain() {
    return <div className="bodyMain">
      <Body1/>
      <Body2 />
    </div>;
  }
// BODY END



// FOOTER START
  function Footer1() {
    return <div className="footer1"></div>;
  }
  function Footer2(props) {
    return <div className="footer2">{props.text}</div>;
  }

  function FooterMain() {
    return <div className="footerMain">
      <Footer1 />
      <Footer2 text="CPEITEL3"/>
      <Footer2 text="IT3B"/>
      <Footer1 />
    </div>;
  }

  function App() {
    return (
      <div className="container">
        <HeaderMain name="Coeli"/>
        <BodyMain />
        <FooterMain name="Brillante"/>
      </div>
    )
  }
// FOOTER END

export default App