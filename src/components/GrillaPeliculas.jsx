import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';

const GrillaPeliculas = () => {
    return (
        <section className='container my-5'>
            <Row xs={1} md={2} className="g-2">
                <Col >
                    <Card className='mb-2'>
                        <Card.Body>
                            <Card.Title>Card title</Card.Title>
                            <Card.Text>
                                This is a longer card with supporting text below as a natural
                                lead-in to additional content. This content is a little bit
                                longer.
                            </Card.Text>
                            <Button variant="danger">Borrar</Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </section>
    );
};

export default GrillaPeliculas;