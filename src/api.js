// import './App.css';
// import { useState } from 'react';

// function App() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("")




//   const fetchUsers = async()=>{
//     try{
//       setLoading(true)
//       setError('');

//       const response = await fetch("https://jsonplaceholder.typicode.com/users");

//     if (!response.ok){
//       throw new error("Failed to fetch users")
//     }

//     const data = await response.json();
//     console.log(data)

//     setUsers(data)
//   }
//   catch(err){
//     setError(err.message);
//   }
//   finally{
//     setLoading(false);
//   }
//   };

//   return (
//    <div>
//       <h1>User List</h1>

//       <button onClick={fetchUsers}>Load Users</button>

//       {loading && <p>Loading users...</p>}

//       {error && <p>{error}</p>}

//       {users.map((user) => (
//         <p key={user.id}>{user.name}</p>
//       ))}
//     </div>
//   );
// }

// export default App;





// import {useState, useEffect } from 'react'

// function App() {

//   const [search, setSearch] = useState("")
//   const [debouncesearch, setDebounceSearch] = useState("")

//   useEffect(()=>{
//     const  timer = setTimeout(() => {
//       setDebounceSearch(search)
      
//     }, 500);
//     return ()=>{
//       clearTimeout(timer)
//     }


//   },[search])


//   return (
//  <div>
//       <h1>Debounce Search</h1>

//       <input
//         type="text"
//         placeholder="Search here..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <h3>Typing: {search}</h3>

//       <h3>Search Result: {debouncesearch}</h3>
//     </div>
//   );
// }
   

// export default App






// import React, {useEffect, useState } from 'react'

// function App() {

//   const [users, setUsers] = useState([]);
//   const [currentpage, setCurrentPage] = useState(1);


//   const userperpage = 10;

//   useEffect(()=>{
//     const fetchuser = async ()=>{
//       const response = await fetch ("https://jsonplaceholder.typicode.com/albums")

//       const data = await response.json();

//       setUsers(data);
//     }
//     fetchuser();
//   })

//   const lastIndex = currentpage * userperpage;
//   const firstIndex = lastIndex - userperpage;

//   const currentUsers = users.slice(firstIndex, lastIndex)

//   const totalPages = Math.ceil(users.length/userperpage) 





//   return (
//     <div>
//       <h1>User Pagination</h1>

//       {currentUsers.map((user) => (
//         <p key={user.id}>
//           {user.id}. {user.title}
//         </p>
//       ))}

//       <button
//         onClick={() => setCurrentPage(currentpage - 1)}
//         disabled={currentpage === 1}
//       >
//         Previous
//       </button>

//       <span> Page {currentpage} of {totalPages} </span>

//       <button
//         onClick={() => setCurrentPage(currentpage + 1)}
//         disabled={currentpage === totalPages}
//       >
//         Next
//       </button>
//     </div>
//   )
// }

// export default App

















// import { useState, useEffect } from 'react';
// import './App.css';

// function App() {
//   const [search, setSearch] = useState('');
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const productsPerPage = 2;

//   useEffect(() => {
//     if (!search.trim()) {
//       setProducts([]);
//       return;
//     }

//     const timer = setTimeout(async () => {
//       try {
//         setLoading(true);
//         const response = await fetch(`https://dummyjson.com/products/search?q=${search}`);
//         if (!response.ok)
//            throw new Error('Something went wrong');

//         const data = await response.json();

//         setProducts(data.products);
//         setCurrentPage(1);
//       } catch (error) {
//         console.log(error);
//         setProducts([]);
//       } finally {
//         setLoading(false);
//       }
//     }, 500);

//     return () => clearTimeout(timer);
//   }, [search]);

//   const lastIndex = currentPage * productsPerPage;
//   const firstIndex = lastIndex - productsPerPage;
//   const currentProducts = products.slice(firstIndex, lastIndex);
//   const totalPages = Math.ceil(products.length / productsPerPage);

//   return (
//     <div className="app">
//       <h1>Product Search</h1>
//       <input
//         type="text"
//         placeholder="Search products..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         className="search-input"
//       />
//       {loading && <p className="loading">Searching...</p>}
//       <div className="product-grid">
//         {currentProducts.map((product) => (
//           <div key={product.id} className="product-card">
//             <img src={product.thumbnail} alt={product.title} className="product-image" />
//             <div className="product-info">
//               <h3 className="product-title">{product.title}</h3>
//               <p className="product-price">${product.price}</p>
//               <p className="product-rating">★ {product.rating}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//       {products.length === 0 && !loading && search.trim() && (
//         <p className="no-results">No products found</p>
//       )}
//       {totalPages > 1 && (
//         <div className="pagination">
//           <button
//             onClick={() => setCurrentPage(currentPage - 1)}
//             disabled={currentPage === 1}
//             className="page-btn"
//           >
//             Previous
//           </button>
//           <span className="page-info">Page {currentPage} of {totalPages}</span>
//           <button
//             onClick={() => setCurrentPage(currentPage + 1)}
//             disabled={currentPage === totalPages}
//             className="page-btn"
//           >
//             Next
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;












import { useEffect, useState } from "react";

// function App() {
//   const [blogs, setBlogs] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [count, setCount] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [pageperdata, setPagePerData] = useState();

//   useEffect(() => {
//     const fetchBlogs = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch(`https://agiletechstudio.net/api/get-blogs?pageSize=${pageperdata}&pageNumber=${currentPage}`);
//         const data = await response.json();
        

//         setBlogs(data.data.blogs);
//         setTotalPages(data.data.totalPages);
      


//       } catch (error) {
//         console.log(error.message);
//       } finally {
//         setLoading(false);
//       } 
//   };

//     fetchBlogs();
//   }, [currentPage, pageperdata]);

//    const handleClick =()=>{
//     setCount(count + 1);
//   }

//   return (
//     <div>
//       <h1>Blogs</h1>
//       {loading && <p>Loading...</p>}
//       <select value={pageperdata} onChange={(e) => setPagePerData(e.target.value)}>
//         <option value= {0}>Select Data</option>
//         <option value={1}>1</option>
//         <option value={3}>3</option>
//         <option value={5}>5</option>
//         <option value={6}>6</option>
//       </select>

//       {(
//         blogs.map((blog) => (
//           <div key={blog.id}>
//             <h3>{blog.tittle}</h3>
//             <p>{blog.subTittle}</p>
//           </div>
//         ))
//       )}

//       <button
//         disabled={currentPage === 1}
//         onClick={() => setCurrentPage(currentPage - 1)}
//       >
//         Previous
//       </button>

//       <span> {currentPage} / {totalPages} </span>

//       <button
//         disabled={currentPage === totalPages}
//         onClick={() => setCurrentPage(currentPage + 1)}
//       >
//         Next
//       </button>
//       <div>
//         <button onClick={handleClick}> Count</button>
//          <h2>{count}</h2>
//       </div>

      
//     </div>
    

    
//   );
// }

// export default App;