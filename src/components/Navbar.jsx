import styles from "./Navbar.module.css";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <aside className={styles.sidebar} dir="rtl">
      <NavLink to="/" className={styles["sidebar-header"]}>
        <img
          className={styles["project-logo"]}
          src="lg.svg"
          alt="لوگوی دانشکدگان مدیریت دانشگاه تهران"
        />

        <div className={styles["project-title"]}>
          <h2>بهینه‌سازی مصرف انرژی</h2>
          <p>دانشکدگان مدیریت دانشگاه تهران</p>
        </div>
      </NavLink>

      <nav className={styles["sidebar-nav"]}>
        <NavLink to="/" end={true} className={styles["isActive"]}>
          <span className={styles["navIcon"]}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-dashboard"><rect width="7" height="9" x="3" y="3" rx="1"></rect><rect width="7" height="5" x="14" y="3" rx="1"></rect><rect width="7" height="9" x="14" y="12" rx="1"></rect><rect width="7" height="5" x="3" y="16" rx="1"></rect></svg>
          </span>
          <span className={styles["navContent"]}>داشبورد</span>
        </NavLink>
        <NavLink to="/record" className={styles["isActive"]}>
          <span className={styles["navIcon"]}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clipboard-list"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path></svg>
          </span>
          <span className={styles["navContent"]}>ثبت و مدیریت داده ها</span>
        </NavLink>
        <NavLink to="/analysis" className={styles["isActive"]}>
          <span className={styles["navIcon"]}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chart-column"><path d="M3 3v16a2 2 0 0 0 2 2h16"></path><path d="M18 17V9"></path><path d="M13 17V5"></path><path d="M8 17v-3"></path></svg>
          </span>
          <span className={styles["navContent"]}>تحلیل مصرف</span>
        </NavLink>
        <NavLink to="/prediction" className={styles["isActive"]}>
          <span className={styles["navIcon"]}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-brain-circuit"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"></path><path d="M9 13a4.5 4.5 0 0 0 3-4"></path><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"></path><path d="M3.477 10.896a4 4 0 0 1 .585-.396"></path><path d="M6 18a4 4 0 0 1-1.967-.516"></path><path d="M12 13h4"></path><path d="M12 18h6a2 2 0 0 1 2 2v1"></path><path d="M12 8h8"></path><path d="M16 8V5a2 2 0 0 1 2-2"></path><circle cx="16" cy="13" r=".5"></circle><circle cx="18" cy="3" r=".5"></circle><circle cx="20" cy="21" r=".5"></circle><circle cx="20" cy="8" r=".5"></circle></svg>          </span>
          <span className={styles["navContent"]}>پیشبینی</span>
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
