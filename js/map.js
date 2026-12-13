document.addEventListener('DOMContentLoaded', () => {
  const mapEl = document.getElementById('map');
  if (!mapEl) return;

  const map = new maplibregl.Map({
    container: 'map',
    style: 'https://tiles.openfreemap.org/styles/liberty',
    center: [49.14, 55.785],
    zoom: 12
  });

  // Обновлённый список точек с изображениями (URL можно заменить на свои)
  const places = [
    {
      coords: [49.127376, 55.797351],
      title: 'Памятник Р. Яхину',
      desc: 'Сквер на ул. Большая Красная, 35, напротив консерватории. Открыт в 2017 году. Композитор изображён сидящим на лавке, рядом — птица (отсылка к песне «Не улетай, соловей»).',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPaYBkmiSj4_u7uA8gnuAthyxMfNvjuNOoy3EBfKQ6bXozIttnIL4-ayoN&s=10' // Примерный URL, лучше проверить
    },
    {
      coords: [49.127569, 55.796967],
      title: 'Казанская консерватория',
      desc: 'Место работы Р. Яхина в 1950–1952 гг. (вёл классы композиции и камерного ансамбля). Здание — бывший Дом дворянства (1912 г.).',
      img: 'https://kuda-kazan.ru/uploads/47bc0624e17d348c80a65675a7b48af3.jpg'
    },
    {
      coords: [49.140855, 55.781777],
      title: 'Дом детства',
      desc: 'Бывшая ул. Калинина (Третья Гора), д. 16. Здесь прошли ранние годы композитора.',
      img: 'https://cs12.pikabu.ru/post_img/big/2022/04/18/7/1650277878186888661.png'
    },
    {
      coords: [49.10862, 55.75987],
      title: 'Ново-Татарское кладбище',
      desc: 'Место захоронения Рустема Яхина (1993 г.).',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsI_uab_56AJ_AGmVT250fDw3W60j6VFDTv7fOI7O3HQ&s=10'
    },
    {
      coords: [49.101779, 55.789466],
      title: 'Улица Рустема Яхина',
      desc: 'Улица в Вахитовском районе Казани, названная в честь композитора.',
      img: 'https://static-pano.maps.yandex.ru/v1/?panoid=1366652257_672833546_23_1780817286&size=500%2C240&azimuth=31.3584236185911&tilt=1&api_key=maps&signature=c1-1P2Bw_Qof8sehsddAht3VhhUJJ2bRJ_eyuxzUSFk='
    },
    {
      coords: [49.12467, 55.79537],
      title: 'Татарский театр оперы и балета им. М. Джалиля',
      desc: 'Крупнейшая музыкальная сцена Татарстана. Здесь звучали сочинения Яхина, а в 1987 году был поставлен балет «Фидаи» на его музыку.',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcTl2u6ykyGKyYB9a7vKWJt0ZMFpvHuHqrCnipRu7LTI1M1xW0QdONhuQ&s=10'
    },
    {
      coords: [49.14163, 55.77278],
      title: 'Татарская государственная филармония им. Г. Тукая',
      desc: 'Один из центров музыкальной жизни Казани. Изначально памятник Яхину планировали установить именно здесь.',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjbGAHvUwheeNSE9fCmKpXHyHTE5SSdnD5HQDMoa6CzQ&s=10'
    },
    {
      coords: [49.1295, 55.7948],
      title: 'Казанский музыкальный колледж им. И. В. Аухадеева',
      desc: 'Старейшее музыкальное учебное заведение Казани (основано в 1886 г.). Связано с музыкальной средой, в которой формировался Яхин.',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjM-RE8rTQSvZl9tIK5sF0WN_jylYIbGSlY49cbCrmCvBGI9EWI-J9FU0&s=10'
    },
    {
      coords: [49.1355, 55.7935],
      title: 'Первая музыкальная школа (ДМШ №1 им. Чайковского)',
      desc: 'Сюда 12-летний Рустем Яхин был принят в 1933 году. Окончил школу экстерном за три с половиной года.',
      img: 'https://avatars.mds.yandex.net/get-altay/5538812/2a00000184264e98faa93f00492b751da853/orig'
    }
  ];

  places.forEach(place => {
    // Создаём SVG-ромб в цветах сайта
    const el = document.createElement('div');
    el.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="2" width="14.14" height="14.14" transform="rotate(45 12 2)" fill="#6B1F2E" stroke="#C9A961" stroke-width="2"/>
      </svg>
    `;
    el.style.cursor = 'pointer';

    new maplibregl.Marker({ element: el })
      .setLngLat(place.coords)
      .setPopup(
        new maplibregl.Popup({ offset: 25, maxWidth: '300px' })
          .setHTML(`
            <div style="font-family: 'PT Serif', serif;">
              <img src="${place.img}" alt="${place.title}" style="width:100%; height:auto; display:block; margin-bottom:8px; border:1px solid #C9A961;">
              <h3 style="font-family: 'Cormorant Garamond', serif; color:#4A1420; margin:0 0 6px;">${place.title}</h3>
              <p style="font-size:14px; margin:0; color:#2A1F17;">${place.desc}</p>
            </div>
          `)
      )
      .addTo(map);
  });
});