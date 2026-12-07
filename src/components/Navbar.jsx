import styles from "./Navbar.module.css";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <aside className={styles.sidebar} dir="rtl">
      <div className={styles["sidebar-header"]}>
        <img
          className={styles["project-logo"]}
          src="lg.svg"
          alt="لوگوی دانشکدگان مدیریت دانشگاه تهران"
        />

        <div className={styles["project-title"]}>
          <h2>بهینه‌سازی مصرف انرژی</h2>
          <p>دانشکدگان مدیریت دانشگاه تهران</p>
        </div>
      </div>

      <nav className={styles["sidebar-nav"]}>
        <NavLink to="/" end={true} className={styles["isActive"]}>
          <span>داشبورد</span>
        </NavLink>
        <NavLink to="/record" className={styles["isActive"]}>
          <span>ثبت و مدیریت داده ها</span>
        </NavLink>
        <NavLink to="/analysis" className={styles["isActive"]}>
          <span>تحلیل مصرف</span>
        </NavLink>
        <NavLink to="/prediction" className={styles["isActive"]}>
          <span>پیشبینی</span>
        </NavLink>
      </nav>

      <div className={styles["sidebar-footer"]}>
        پروژه کارشناسی محمدمهدی علی محمدلو
        <br />
        استاد راهنما: دکتر عالیه کاظمی
      </div>
    </aside>
  );
}

export default Navbar;
