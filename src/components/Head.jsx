import { NavLink } from "react-router-dom";
const Head = () => {
  return (
    <div className="heading">
      <img  style={{backgroundColor:'beige'}}className="logo" src="https://marketplace.canva.com/EAFaFUz4aKo/3/0/1600w/canva-yellow-abstract-cooking-fire-free-logo-tn1zF-_cG9c.jpg" alt="img" />
      <div className="navbarElements">
        <ul>
          <li>
            <NavLink style={({ isActive })=> isActive?{textDecoration: "none", border:'1px solid lightgray',borderRadius:'10px',padding:'15px',backgroundColor:'lightgray',color:'black'}:{color:'black',textDecoration: "none","&:hover":{
              border:'1px solid lightgray',borderRadius:'10px',backgroundColor:'lightgray'
            }}} to="/">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              style={({ isActive })=> isActive?{textDecoration: "none", border:'1px solid lightgray',borderRadius:'10px',padding:'15px',backgroundColor:'lightgray',color:'black'}:{color:'black',textDecoration: "none","&:hover":{
                border:'1px solid lightgray',borderRadius:'10px',backgroundColor:'lightgray'
              } }}
              to="/profile"
            >
              Profile
            </NavLink>
          </li>
          <li>
            <NavLink
              style={({ isActive })=> isActive?{textDecoration: "none", border:'1px solid lightgray',borderRadius:'10px',padding:'15px' ,backgroundColor:'lightgray',color:'black'}:{color:'black',textDecoration: "none", "&:hover":{
                border:'1px solid lightgray',borderRadius:'10px',backgroundColor:'lightgray'
              }}}
              to="/achievements"
            >
              Achievements
            </NavLink>
          </li>
          <li>
            <NavLink
              style={({ isActive })=> isActive?{textDecoration: "none", border:'1px solid lightgray',borderRadius:'10px',padding:'15px',backgroundColor:'lightgray',color:'black' }:{color:'black',textDecoration: "none","&:hover":{
                border:'1px solid lightgray',borderRadius:'10px',backgroundColor:'lightgray'
              }}}
              to="/about"
            >
              About
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Head;
