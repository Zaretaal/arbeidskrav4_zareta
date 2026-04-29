/**import "./App.css";
import AssignmentList from "./components/AssignmentList";

export default function App() {
  return (
    <>
      <header>
        <p>Gruppe: UIN26_44</p>
      </header>

      <main>
        <section>
          <h2>Gruppemedlem Zareta</h2>

          <article>
            <img src="/Hogskolesenteretihalden.jpg" alt="/illustrasjon"/>
            <h2>Zareta Alaeva</h2>
            <p>
              <a href="mailto:zaretaalaeva@icloud.com">zaretaalaeva@icloud.com</a>
            </p>
            <p>Bachelorstudie: Informasjonssystemer</p>
          </article>
        </section>

        <section>
          <h2>Arbeidskrav i UIN</h2>

          <article>
            <h3>Arbeidskrav 1</h3>
            <p>Denne arbeidskraven var en quiz som skulle bli gjennomført i canvas siden. Du skulle lese først artikler før du gjennomførte den.</p>
          </article>

          <article>
            <h3>Arbeidskrav 2</h3>
            <p>I dette arbeidskravet skulle vi lage et handleliste applikasjon med react. Med denne oppgaven skal du kunne vise at du behersker grunnleggende; sentrale konsepter innen komponentbasert utvikling, state-håndtering og bruk av props.</p>
          </article>
          <h3>Arbeidskrav 3</h3>
          <p>I denne oppgaven skal du utvikle en React-applikasjon som kommuniserer med et eksternt API. Målet er å demonstrere forståelse for oppsett av moderne React-prosjekt, komponentstruktur og gjenbruk, routing med dynamiske parametere, håndtering av API-kall, betinget rendering, semantisk HTML og strukturert oppbygging</p>
          <article></article>
        </section>
      </main>
    </>
  );
}*/
import "./App.css";
import AssignmentList from "./components/AssignmentList";

export default function App() {
  return (
    <>
      <header>
        <h1>Gruppe: UIN26_44</h1>
      </header>

      <main>
        <section>
          <h2>Gruppemedlem Zareta</h2>

          <article>
            <img src="/Hogskolesenteretihalden.jpg" alt="Høgskolesenteret i Halden" />
            <h3>Zareta Alaeva</h3>
            <p>
              <a href="mailto:zaretaalaeva@icloud.com">
                zaretaalaeva@icloud.com
              </a>
            </p>
            <p>Bachelorstudie: Informasjonssystemer</p>
          </article>
        </section>

        <AssignmentList />
      </main>
    </>
  );
}