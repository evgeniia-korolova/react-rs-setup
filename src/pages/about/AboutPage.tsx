import styles from './AboutPage.module.css';
export function AboutPage() {
  return (
    <section className={styles['about-page']}>
      <div className={styles['about-page__avatar']}>
        <img src={`${import.meta.env.BASE_URL}avatar.png`} alt="Evgeniia Korolova" />
      </div>

      <section className={styles['about-page__content']}>
        <h1 className={styles['about-page__title']}>My name is Evgeniia Korolova.</h1>

        <h2 className={styles['about-page__subtitle']}>I am a Frontend Developer</h2>

        <p>
          Specializing in building robust Angular applications and enterprise-level CRM systems.
          Focused on creating scalable, high-performance solutions with clean and maintainable code.
        </p>

        <p>
          Currently expanding my expertise in React and its ecosystem through the RS School React
          course.
        </p>

        <a href="https://rs.school/courses/reactjs" target="_blank" rel="noreferrer">
          RS School React Course
        </a>
      </section>
    </section>
  );
}
