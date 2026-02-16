import { Link } from "react-router-dom";
//tambahkah react-router-dom di cmd agar bisa pakai link untuk buaka page lainnya 
type HeaderProps = {
  nama: string;
  umur: string;
}
function Header ({nama, umur}: HeaderProps) {

        return(
            <header>
                <h1>halo ak {nama}, dengan umur {umur} saya membuat My website</h1>
                <nav>
                    <ul>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Catatan</a></li>
                        <li><Link to="/isiNugget">nugget</Link></li>   
                        <li><a href="#">pisang hoheng </a></li>                     
                        <li><a href="#">ayam geprek </a></li>
                    </ul>
                </nav>
            </header>
        )
}

export default Header