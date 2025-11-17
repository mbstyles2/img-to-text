
function Nav(){


    return(
        <>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" />
    <nav className="navbar">
        <div className="logo">ZImg</div>

        <input type="checkbox" id="menu-toggle" />
        <label htmlFor="menu-toggle" className="menu-icon">&#9776;</label>

        <div className="nav-links">
        <ul className="left-links">
            <li><a href="#">Img to PDF</a></li>
            <li><a href="#">Img to Word</a></li>
            <li><a href="#">Img to Excel</a></li>
            <li><a href="#">Img Translator</a></li>
        </ul>
        <ul className="right-links">
            <li><a href="#"><i className='fa fa-shop'></i> Pricing</a></li>
            <li><a href="#"><i className='fa fa-user'></i> Register</a></li>
            <li><a href="#"><i className='fa fa-phone'></i> Contact</a></li>
        </ul>
        </div>
    </nav>
        
        </>
    )
}

export default Nav