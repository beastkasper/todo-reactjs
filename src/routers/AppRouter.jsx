import { Route, Routes } from "react-router"
import Home from "../pages/Home/Home"
import Todo from "../pages/Todo/Todo"

const AppRouter = () => {
    return (
        <Routes>
            <Route index element={<Home/>} />
            <Route path="todo" element={<Todo/>} />
        </Routes>
    )
}

export default AppRouter