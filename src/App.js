import React from 'react';
import { Navbar, Container, Card } from 'react-bootstrap';

function App() {
  return (
    <>
      <div className="App">
        
        {/* Navbar */}
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand>My First React App</Navbar.Brand>
          </Container>
        </Navbar>

        {/* Heading */}
        <h1 style={{ textAlign: 'center', margin: '20px' }}>
          Welcome to React
        </h1>

        {/* Cards */}
        <Container className="d-flex justify-content-around">
          
          <Card style={{ width: '18rem' }}>
            <Card.Body>
              <Card.Title>Card 1</Card.Title>
              <Card.Text>
                This is the first card.
              </Card.Text>
            </Card.Body>
          </Card>

          <Card style={{ width: '18rem' }}>
            <Card.Body>
              <Card.Title>Card 2</Card.Title>
              <Card.Text>
                This is the second card.
              </Card.Text>
            </Card.Body>
          </Card>

          <Card style={{ width: '18rem' }}>
            <Card.Body>
              <Card.Title>Card 3</Card.Title>
              <Card.Text>
                This is the third card.
              </Card.Text>
            </Card.Body>
          </Card>

        </Container>
      </div>
    </>
  );
}

export default App;
