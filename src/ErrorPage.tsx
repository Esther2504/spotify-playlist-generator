import React from 'react'
import styled from 'styled-components'
import { NavLink } from 'react-router'

export default function ErrorPage() {
  return (
    <Container>
      <div>
      <h1>404</h1>
      <h2>The page you're looking for doesn't exist</h2>
      </div>
      <NavLink to="https://spotifyplaylisttools.netlify.app/"><Button>Back to the homepage</Button></NavLink>
      </Container>
  )
}

const Container = styled.div`
max-width: 1400px;
width: 100%;
margin: 100px auto;
display: flex;
flex-direction: column;
align-items: center;
gap: 40px;
scroll-behavior: smooth;
position: relative;
text-align: center;

h1 {
font-size: 3rem;
margin-bottom: 5px;
}
h2 {
font-size: 1.5rem;
}
a {
text-align: center;
display: block;
margin: 7px 0 0;
text-decoration: none;
}
`
const Button = styled.div`
background: #148255;
color: #fff;
padding: 10px 20px;
text-decoration: none;
border-radius: 20px;
width: fit-content;
font-size: 1.2rem;
font-weight: bold;
`