import { render,screen } from "@testing-library/react"
import Grocery from "../components/Grocery"
import "@testing-library/jest-dom"

test("should test the Grocery page loading",()=>{
    render (<Grocery />)
     const heading=screen.getByRole("heading")
     expect(heading).toBeInTheDocument();
})