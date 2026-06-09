import React from "react";
import {useEffect, useState } from "react";
import '../styles/Home.css';
import axios from "axios";

const Home = () => {
    const [categories, setCategories] = useState([]);
    
    const fetchCategories = () => {
        axios.get(`http://localhost:5000/api/categories/list`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        })
            .then(response => {
                // console.log(response.data);
                setCategories(response.data.categories);
            })
            .catch(error => {
                console.error("There was an error fetching categories!", error);
            });
    }

    useEffect(() => {
        fetchCategories();
    }, []);
    
    return (
        <div className="home-container">
            <h2>Choose from any categories below!</h2>
            {/* <button className="btn btn-primary" onClick={fetchCategories} >Load Categories</button> */}
            <br/>
            <div className="categories-list">
                {categories?.map(category => (
                    <div key={category._id} className="category-card" onClick={()=>window.location.href = `/products?category=${category.title}&categoryId=${category._id}`}>
                        <h3>{category.title}</h3>
                        <p>{category.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
    
export default Home;

// import React, { useEffect, useState } from "react";
// import '../styles/Home.css';
// import axios from "axios";
// // import { useNavigate } from "react-router-dom";

// const Home = () => {

//     // const [categories, setCategories] = useState([]);
//     // const navigate = useNavigate();

//     const fetchCategories = async () => {
//         try {

//             const response = await axios.get(
//                 "http://localhost:5000/api/categories/list",
//                 {
//                     headers: {
//                         Authorization: localStorage.getItem("token")
//                             ? `Bearer ${localStorage.getItem("token")}`
//                             : ""
//                     }
//                 }
//             );

//             setCategories(response.data.categories || []);

//         } catch (error) {
//             console.error(
//                 "There was an error fetching categories!",
//                 error
//             );
//         }
//     };

//     useEffect(() => {
//         fetchCategories();
//     }, []);

//     return (
//         <div className="home-container">

//             <h1>Welcome to the E-commerce App</h1>

//             <button
//                 className="btn btn-primary"
//                 onClick={fetchCategories}
//             >
//                 Load Categories
//             </button>

//             <div className="category-list">

//                 {categories?.map(category => (

//                     <div
//                         key={category._id}
//                         className="category-card"
//                         onClick={() =>
//                             navigate(
//                                 `/products?category=${category.title}&categoryId=${category._id}`
//                             )
//                         }
//                     >
//                         <h3>{category.title}</h3>
//                         <p>{category.description}</p>
//                     </div>

//                 ))}

//             </div>

//         </div>
//     );
// };

// export default Home;