import { Accordion } from './components/accordion';
import { FAQs } from './data/faqs';

function App() {
  return (
    <Accordion>
      {FAQs.map(faq => (
        <Accordion.Item key={faq.id} itemId={faq.id}>
          <Accordion.Header>{faq.question}</Accordion.Header>
          <Accordion.Body>{faq.answer}</Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}

export default App;
