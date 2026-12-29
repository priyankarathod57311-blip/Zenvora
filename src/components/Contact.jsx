import Form from 'react-bootstrap/Form'
import { useForm } from 'react-hook-form'
import emailjs from '@emailjs/browser'
import PageHero from './PageHero.jsx'
import SocialLinks from './SocialLinks.jsx'

function Contact() {
  const { handleSubmit, register } = useForm()

  async function sendmsg(data) {
    const templateParameter = {
      name: data.name,
      email: data.email,
      message: data.msg
    }

    try {
      await emailjs.send('service_3je0f7p', 'template_sr7b1pb', templateParameter, 'gHHMe-pag0kscxRS1')
      console.log('Email sent successfully')
    } catch (error) {
      console.error('Error sending email - ', error.text)
    }
  }

  return (
    <main className="contact-page">
      <PageHero
        eyebrow="We’re here to help"
        title="Let’s get in touch."
        description="Have a question, an idea, or need a hand with your order? Send us a message and we’ll be happy to help."
      />

      <section className="contact-intro" aria-label="Other ways to connect">
        <span className="contact-eyebrow">Get in touch</span>
        <h2>We’d love to hear from you</h2>
        <p>
          Tell us what you need using the form. Our team will get back to you
          as soon as possible.
        </p>
        <SocialLinks heading="Follow Zenvora" />
      </section>

      <Form className="contact-form" onSubmit={handleSubmit(sendmsg)}>
        <h2>Send us a message</h2>
        <p>Fill in the details below and we’ll be in touch.</p>

        <Form.Group controlId="contactName">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Your name"
            required
            {...register('name')}
          />
        </Form.Group>

        <Form.Group controlId="contactEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control
            type="email"
            placeholder="you@example.com"
            required
            {...register('email')}
          />
        </Form.Group>

        <Form.Group controlId="contactMessage">
          <Form.Label>Message</Form.Label>
          <Form.Control
            as="textarea"
            rows={5}
            placeholder="How can we help?"
            required
            {...register('msg')}
          />
        </Form.Group>

        <button className="contact-submit" type="submit">
          Send message
        </button>
      </Form>
    </main>
  )
}

export default Contact
