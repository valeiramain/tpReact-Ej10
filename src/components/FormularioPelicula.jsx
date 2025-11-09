
import { Form, Button } from 'react-bootstrap';
import GrillaPeliculas from './GrillaPeliculas';

const FormularioPelicula = () => {
    return (
        <section>
            <Form className="container section-transparente">
                <h2 className='text-light text-center py-3'>Alta Película 🎞️</h2>
                <Form.Group className="mb-3" controlId="exampleForm.Controlnombre">
                    <Form.Label className='text-light'>Nombre Película:</Form.Label>
                    <Form.Control type="text" placeholder="Ej: El Padrino" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="exampleForm.ControlDescripcion">
                    <Form.Label className='text-light'>Descripción:</Form.Label>
                    <Form.Control as="textarea" rows={3} placeholder='Argumento de la Película' />
                </Form.Group>
                <Form.Group className="mb-3" controlId="exampleForm.ControlCategoria">
                    <Form.Label className='text-light'>Categoría:</Form.Label>
                    <Form.Select aria-label="Categoría">
                        <option value=''>Seleccione Categoría</option>
                        <option value="Terror">Terror</option>
                        <option value="Drama">Drama</option>
                        <option value="Ciencia Ficción">Ciencia Ficción</option>
                        <option value="Comedia">Comedia</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group className="my-2 text-center">
                    <Button variant="primary" type='submit' className='mb-3'>Guardar</Button>
                </Form.Group>
            </Form>
            <GrillaPeliculas></GrillaPeliculas>
            
        </section>
    );
};

export default FormularioPelicula;