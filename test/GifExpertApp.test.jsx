import { GifExpertApp } from "../src/GifExpertApp"
import { fireEvent, render, screen } from "@testing-library/react";


describe('Pruebas en <GifExpertApp />', () => {
  
    const newCategory = 'fortnite' 

    test('debe añadir una categoria nueva al arreglo', () => {

        const { container } = render( <GifExpertApp/> )
        expect ( container ).toMatchSnapshot();

        const input = screen.getByRole('textbox');
        const form = screen.getByRole('form');

        fireEvent.input(input, { target: { value: newCategory } } );
        fireEvent.submit(form);

        fireEvent.input(input, { target: { value: newCategory + '1' } } );
        fireEvent.submit(form)

        fireEvent.input(input, { target: { value: newCategory + '2' } } );
        fireEvent.submit(form)

        expect( screen.getAllByRole( "heading", { level: 3 } ).length ).toBe(3)
        // screen.debug()
    });


    test('No debe añadir otra categoria si la categoria tiene el mismo nombre', () => {
      
        render( <GifExpertApp/> )

        const input = screen.getByRole('textbox');
        const form = screen.getByRole('form');

        fireEvent.input(input, { target: { value: newCategory } } );
        fireEvent.submit(form);

        fireEvent.input(input, { target: { value: newCategory } } );
        fireEvent.submit(form)

        expect( screen.getAllByRole( "heading", { level: 3 } ).length ).toBe(1)
        // screen.debug()

    });
    
});
