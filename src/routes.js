import Home from "./pages/home/Home"
import NewProduct from "./pages/products/NewProduct"
import Products from "./pages/products/Products"
import EditUser from "./pages/users/EditUser"
import NewUser from "./pages/users/NewUser"
import UserList from "./pages/users/UserList"

const routes = [
    {path: "/" , element: <Home />},
    {path: "/users" , element: <UserList />},
    {path: "/editUser/:id" , element: <EditUser />},
    {path: "/newUser" , element: <NewUser />},
    {path: "/products" , element: <Products />},
    {path: "/newProduct" , element: <NewProduct />},
]

export default routes