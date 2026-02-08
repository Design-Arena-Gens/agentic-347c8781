export default function Home() {
  return (
    <main style={styles.main}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>طارق خان سکریپ ڈیلر</h1>
          <p style={styles.subtitle}>Tariq Khan Scrap Dealer</p>
        </header>

        <section style={styles.services}>
          <h2 style={styles.sectionTitle}>ہم کیا خریدتے ہیں</h2>
          <div style={styles.serviceGrid}>
            <div style={styles.serviceCard}>
              <div style={styles.icon}>⚡</div>
              <h3 style={styles.serviceTitle}>پرانے بریکر</h3>
              <p style={styles.serviceDesc}>Old Breakers</p>
            </div>
            <div style={styles.serviceCard}>
              <div style={styles.icon}>🔌</div>
              <h3 style={styles.serviceTitle}>کنڈیکٹر اور ریلے</h3>
              <p style={styles.serviceDesc}>Conductors & Relays</p>
            </div>
            <div style={styles.serviceCard}>
              <div style={styles.icon}>📱</div>
              <h3 style={styles.serviceTitle}>پرانے موبائل کے سرکٹ</h3>
              <p style={styles.serviceDesc}>Old Mobile Circuits</p>
            </div>
            <div style={styles.serviceCard}>
              <div style={styles.icon}>💻</div>
              <h3 style={styles.serviceTitle}>پرانے کمپیوٹر کا سکریپ</h3>
              <p style={styles.serviceDesc}>Old Computer Scrap</p>
            </div>
          </div>
        </section>

        <section style={styles.contact}>
          <h2 style={styles.sectionTitle}>رابطہ کریں</h2>
          <div style={styles.contactBox}>
            <div style={styles.whatsappIcon}>💬</div>
            <h3 style={styles.contactTitle}>WhatsApp پر رابطہ کریں</h3>
            <a href="https://wa.me/923175248845" style={styles.phoneLink} target="_blank" rel="noopener noreferrer">
              <span style={styles.phone}>03175248845</span>
            </a>
            <a href="https://wa.me/923175248845" style={styles.button} target="_blank" rel="noopener noreferrer">
              WhatsApp پر میسج کریں
            </a>
          </div>
        </section>

        <footer style={styles.footer}>
          <p>© 2024 طارق خان سکریپ ڈیلر - تمام حقوق محفوظ ہیں</p>
        </footer>
      </div>
    </main>
  )
}

const styles = {
  main: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    fontFamily: 'Tahoma, Arial, sans-serif',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: 'white',
    borderRadius: '20px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
    overflow: 'hidden',
  },
  header: {
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    color: 'white',
    padding: '60px 20px',
    textAlign: 'center',
  },
  title: {
    fontSize: '3rem',
    margin: '0 0 10px 0',
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
  },
  subtitle: {
    fontSize: '1.5rem',
    margin: '0',
    opacity: '0.9',
  },
  services: {
    padding: '60px 20px',
    backgroundColor: '#f8f9fa',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    textAlign: 'center',
    marginBottom: '40px',
    color: '#1e3c72',
    fontWeight: 'bold',
  },
  serviceGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  serviceCard: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '15px',
    textAlign: 'center',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
  },
  icon: {
    fontSize: '3rem',
    marginBottom: '15px',
  },
  serviceTitle: {
    fontSize: '1.5rem',
    marginBottom: '10px',
    color: '#2a5298',
  },
  serviceDesc: {
    fontSize: '1rem',
    color: '#666',
  },
  contact: {
    padding: '60px 20px',
    backgroundColor: 'white',
  },
  contactBox: {
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: '#f8f9fa',
    padding: '40px',
    borderRadius: '15px',
    textAlign: 'center',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
  },
  whatsappIcon: {
    fontSize: '4rem',
    marginBottom: '20px',
  },
  contactTitle: {
    fontSize: '1.8rem',
    marginBottom: '20px',
    color: '#1e3c72',
  },
  phoneLink: {
    textDecoration: 'none',
    display: 'block',
    marginBottom: '20px',
  },
  phone: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#25D366',
    direction: 'ltr',
    display: 'inline-block',
  },
  button: {
    display: 'inline-block',
    backgroundColor: '#25D366',
    color: 'white',
    padding: '15px 40px',
    borderRadius: '50px',
    textDecoration: 'none',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    transition: 'background-color 0.3s ease, transform 0.3s ease',
    boxShadow: '0 4px 15px rgba(37, 211, 102, 0.4)',
  },
  footer: {
    backgroundColor: '#1e3c72',
    color: 'white',
    textAlign: 'center',
    padding: '30px 20px',
    fontSize: '1rem',
  },
}
