import Link from 'next/link';
import Header from '../compnents/Header/Header'
import styles from './about.module.css'

const FEATURES = [
  {
    title: 'Рисование и правки',
    description:
      'Кисть, заливка, ластик, пипетка, контурные и залитые фигуры, а также вставка текста прямо на активный слой.',
  },
  {
    title: 'Слои и история действий',
    description:
      'Создание и удаление слоёв, переключение видимости, изменение порядка и откат/повтор шагов через Ctrl+Z / Ctrl+Y.',
  },
  {
    title: 'Холст и сетка для спрайтов',
    description:
      'Пресеты 32×32, 64×64 и 512×512, сетка (8–64 px), зум до 1600%, рука для перемещения, поворот на 90° и отражение.',
  },
  {
    title: 'Фильтры и PNG-экспорт',
    description:
      'Яркость, контрастность, grayscale и сепия с возможностью применить фильтры к слою и скачать готовый PNG.',
  },
];

export default function AboutPage(){
    return(
        <>
        <section>
              <Header/>
            <div className={styles.container}>
            </div>
        </section>
        </>
    )
}