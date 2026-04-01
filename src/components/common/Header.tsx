export default function Header() {
    return <div className="container-fluid">
        <a className="navbar-brand" href="index.html">
            <img src="https://www.citypng.com/public/uploads/preview/hd-starbucks-blue-circle-woman-logo-png-70175169477861207dgea2d6k.png" alt="Logo" />
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainMenu"
            aria-controls="mainMenu" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainMenu">
            <ul className="navbar-nav mx-auto fs-4">
                <li className="nav-item px-md-5"><a className="nav-link lora text-white" href="index.html">Menu1</a></li>
                <li className="nav-item px-md-5"><a className="nav-link lora text-white" href="index.html">Menu2</a></li>
                <li className="nav-item px-md-5"><a className="nav-link lora text-white" href="index.html">Menu3</a></li>
                <li className="nav-item px-md-5"><a className="nav-link lora text-white" href="index.html">Menu4</a></li>
            </ul>
            <a href="index.html" className="nav-link mt-3 mt-sm-0 ms-sm-3">
                <img
                    src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
                    alt="Login"
                    style={{ maxWidth: "5vw" }}
                />
            </a>
        </div>
    </div>
}