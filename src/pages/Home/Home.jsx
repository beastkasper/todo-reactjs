import styles from "./Home.module.css"

const Home = () => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.container}>
                <div className={styles.info_block_wrap}>
                    <h1 className={styles.title}>Talk openly <br /> <span> Develop openly </span> </h1>

                    <p className={styles.info}>For open source practitioners committed to <br /> Open Source Program Offices (OSPO).</p>

                    <p className={styles.desc}>TODO is an open community of practitioners who aim to create and share knowledge,
                        collaborate on practices, tools, and other ways to run successful and effective
                        Open Source Program Offices and similar Open Source initiatives.
                        TODO Group is formed by its Community participants and ambassadors,
                        OSPO Associates and General Members.</p>

                    <img className={styles.img} width="585" height="530" src="https://todogroup.org/img/home-teamwork.png" alt="People collaborating" loading="eager" decoding="async" />
                </div>
                <a href="/todo" className={styles.todo} > GO to todo</a>

            </div>
        </div>
    )
}

export default Home