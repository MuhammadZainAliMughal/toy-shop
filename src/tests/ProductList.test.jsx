import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ProductList from '../components/ProductList'
import { StoreProvider } from '../context/StoreContext'

const renderList = () =>
    render(
        <StoreProvider>
            <ProductList />
        </StoreProvider>
    )

test('renders sample product names and prices', () => {
    renderList()
    expect(screen.getByText('Teddy Bear')).toBeInTheDocument()
    expect(screen.getByText('Rs. 1,500')).toBeInTheDocument()
    expect(screen.getByText('LEGO City Set')).toBeInTheDocument()
    expect(screen.getByText('Rs. 4,500')).toBeInTheDocument()
})

test('search input filters products', async () => {
    renderList()
    const user = userEvent.setup()

    await user.type(screen.getByLabelText(/search toys/i), 'lego')

    expect(screen.getByText('LEGO City Set')).toBeInTheDocument()
    expect(screen.queryByText('Teddy Bear')).not.toBeInTheDocument()
})

test('clicking Add to Cart updates the cart count', async () => {
    renderList()
    const user = userEvent.setup()

    expect(screen.getByText('Items in cart: 0')).toBeInTheDocument()
    await user.click(screen.getAllByRole('button', { name: 'Add to Cart' })[0])
    expect(screen.getByText('Items in cart: 1')).toBeInTheDocument()
})