export default function Footer() {
    return <>
        <div className="container px-5 d-flex flex-row justify-content-evenly social-icons">
            <a href="https://www.facebook.com">
                <img className="" style={{ maxWidth: "50px" }}
                    src="https://static.vecteezy.com/system/resources/thumbnails/022/257/063/small/icon-media-social-facebook-free-vector.jpg" />
            </a>
            <a href="https://www.twitter.com">
                <img className="" style={{ maxWidth: "50px" }}
                    src="https://images.seeklogo.com/logo-png/28/2/twitter-icon-circle-black-logo-png_seeklogo-287042.png" />
            </a>
            <a href="https://www.linkedin.com">
                <img className="" style={{ maxWidth: "50px" }}
                    src="https://img.icons8.com/external-tal-revivo-bold-tal-revivo/1200/external-linkedin-in-logo-used-for-professional-networking-logo-bold-tal-revivo.jpg" />
            </a>
        </div>
        <div className="py-2 d-flex flex-column align-items-center">
            <span className="fs-5 text-center">Centre d'expertise et de perfectionnement en informatique</span>
            <span>2026</span>
        </div>
    </>
}