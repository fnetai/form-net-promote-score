import React from "react";

import Form from '../src';

// A page to look at the scale with: open it with ?show=<name>.
const shows = {
  nps: { title: "How likely are you to recommend us to a friend?", input: { required: true } },
  opinion: { title: "How was the coffee?", input: { min: 1, max: 5, labels: { low: "Not good", high: "Very good" } } },
  agree: { title: "The room was warm enough.", description: "From 1, I do not agree, to 7, I agree.", input: { min: 1, max: 7, labels: false } }
};

export default function App() {
  const name = new URLSearchParams(window.location.search).get("show") || "nps";
  const [answer, setAnswer] = React.useState();
  const [sent, setSent] = React.useState(false);

  if (sent) {
    return <Form key="sent" title="Thank you" description={`The answer was ${JSON.stringify(answer)}.`} input={{ value: answer, labels: false }} controls={[{ title: "Again", action: () => setSent(false) }]} />;
  }

  return <Form key={name} {...(shows[name] || shows.nps)} actionAnswer={(value) => { setAnswer(value); setSent(true); }} />;
}
