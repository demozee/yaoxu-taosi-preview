const stage = document.querySelector('.stage');
const pageHeader = stage.querySelector('.page-header');
const characterTitle = pageHeader.querySelector('#character-title');
const pageTabs = pageHeader.querySelector('.page-tabs');
const [characterTab, researchTab] = pageTabs.querySelectorAll('a');
const characterNav = document.querySelector('.character-nav');
const characterList = characterNav.querySelector('ol');
const brand = document.querySelector('.brand');
const cover = stage.querySelector('#cover');
const coverMap = cover.querySelector('.cover-map');
const coverImage = cover.querySelector('.cover-image');
const coverMarkers = cover.querySelector('.cover-markers');
const coverNote = cover.querySelector('.cover-note');
const coverHint = cover.querySelector('.cover-hint');
const coverOpen = cover.querySelector('.cover-open');
const coverReferences = cover.querySelector('.cover-references');
const coverPreview = cover.querySelector('.cover-preview');
const coverViewLinks = cover.querySelectorAll('.cover-views a');
const coverGallery = cover.querySelector('.cover-gallery');
const coverPanoramas = cover.querySelector('.cover-panoramas');
const coverScenes = [
  {
    id: 'palace', name: '宫城主殿', x: 48.3, y: 36.3, file: '01_宫城主殿_v2',
    text: '全景的白墙来自原稿「宫城的白墙最高」。整圈夯土围墙抹白是美术设定，暂无考古依据。\n近景按全景保留中央长墙和错开的侧墙。灰白抹面参考出土墙皮，侧入口内的台阶是美术推演。',
    alt: '从夯土前庭看陶寺宫城主殿，完整的深色坡屋顶下是木柱、淡灰抹面和中央入口',
    additionalPhotos: [{
      id: 'palace-wall', name: '宫城白墙 · 墙脚仰视', file: '01_宫城白墙_仰视_v3',
      alt: '从宫城外侧仰看连续的中央白墙和错开的两侧墙段，主殿在墙后，右侧凹口露出几级台阶',
    }],
    references: [
      ['高江涛 · 宫殿基址', 'https://www.jianzhujia.net/app/9-view-98714.shtml'],
      ['何驽 · 宫城墙皮', 'https://www.sociostudies.org/upload/sociostudies.org/journal/seh/2018_2/205-234.pdf#page=8'],
    ],
  },
  {
    id: 'lane', name: '城内土巷', x: 32.5, y: 43.3, file: '02_城内土巷',
    text: '一条踩实的土巷从民居门口转进去。近处可见草覆屋檐、泥墙和一件素陶。街巷布局为设定推演。',
    alt: '窄土巷在两座低矮的草顶泥墙民居之间转弯',
  },
  {
    id: 'gate', name: '外城门道', x: 69, y: 47.1, file: '03_外城门道_v2', width: 1671,
    text: '门口一根顺着门洞横跨的木梁，两端落在立柱顶上。洞内的顶梁沿同一方向排列。门道上部构造为场景推演。',
    alt: '黄褐色夯土城墙夹着一条门道，门口横梁架在两侧立柱顶上',
  },
  {
    id: 'kiln', name: '临水陶窑', x: 83.2, y: 58.8, file: '04_临水陶窑',
    text: '小说里陶窑贴着水源，清晨先能听见窑工添柴。特写聚焦窑口、熏黑的泥面和旁边待用的素陶。',
    alt: '水边的低矮陶窑旁有几件素陶，窑口附近留有柴灰和烟痕',
  },
  {
    id: 'ford', name: '水边驮路', x: 66, y: 64.6, file: '05_水边驮路',
    text: '从田边土路走近浅水，蹄印在湿土上变浅。这个过水点取自原稿中南田、北沟和驮路的关系。',
    alt: '带有蹄印的土路顺着河岸下到浅水，岸边露出卵石和稀疏草丛',
  },
];
const observatoryStudy = 'https://www.sociostudies.org/upload/sociostudies.org/journal/seh/2018_2/205-234.pdf';
const astronomyStudy = 'https://files.sciengine.com/pdfs/1672-1799/6iQiR4CFSrqfEgCaT.pdf';
const fieldObservation = 'https://nao.cas.cn/news/zh/202203/t20220330_6414386.html';
const observatoryScenes = [
  {
    name: '夯土台基', x: 28, y: 62,
    text: '陶寺中期小城东南发掘出半圆形多层夯土基址，编号 ⅡFJT1。图中的台阶高度和地面起伏由美术推演。',
    references: [['何驽研究 · 基址平面图', observatoryStudy + '#page=13']],
  },
  {
    name: '柱间观测缝', x: 57.3, y: 42,
    text: '从固定站位望出去，每道窄缝框住山脊的一段。研究者在原址搭起模拟观测柱，复测日出方位。图中的柱高与缝宽是美术设定。',
    references: [['国家天文台 · 实地模拟观测', fieldObservation]],
  },
  {
    name: '固定观测点', x: 68.4, y: 69,
    text: '考古队在台芯中心附近发现浅圆坑，内有三重同心夯土构件，研究者推测这里是固定站位。画面中的凸起圆台与刻圈是美术处理。',
    references: [['何驽研究 · 观测点', observatoryStudy + '#page=14']],
  },
  {
    name: '山脊与节令', x: 18.3, y: 33,
    text: '太阳越过东侧山脊的位置随季节移动，冬至偏南，夏至偏北。研究者据各道缝的朝向和地平轮廓，讨论这处遗址如何用日出辨别节候。',
    references: [['武家璧等 · 观象台的天文功能', astronomyStudy]],
  },
  {
    name: '第十一道日缝', x: 72.6, y: 37.4,
    text: '小说里，昧要等第十一道日缝开启后敲磬授时，通知城外可以动土。画面把它演绎为一道落向圆台的光。考古编号里的东 11 号缝指东北端错开的小门。',
    references: [

      ['国家天文台 · 缝隙编号', fieldObservation],
    ],
  },
];
const coverViews = [
  {
    id: 'cover', title: '陶寺城野', subtitle: '塔尔山西坡', hint: '点标记看说明，再点查看详情。',
    src: coverImage.getAttribute('src'), alt: coverImage.alt, width: coverImage.width, height: coverImage.height,
    scenes: coverScenes,
  },
  {
    id: 'observatory', title: '陶寺观象台', subtitle: '第十一道日缝 · 场景概念图', hint: '点击图中标记，查看遗址、观测原理和文献。',
    src: '场景概念/陶寺_封面分镜/观象台·第十一道日缝.png',
    alt: '观象台设定全景。日出光线穿过夯土柱间的一道狭缝，照向前方的圆形观测台。',
    width: 2560, height: 1440, scenes: observatoryScenes,
  },
];
const imageViewer = document.querySelector('#image-viewer');
const viewerSceneTitle = imageViewer.querySelector('.viewer-scene-title');
const viewerClose = imageViewer.querySelector('.viewer-close');
const viewerViewport = imageViewer.querySelector('.viewer-viewport');
const viewerCanvas = imageViewer.querySelector('.viewer-canvas');
const viewerThumbnails = imageViewer.querySelector('.viewer-thumbnails');
const viewerZoom = imageViewer.querySelector('.viewer-zoom');
const settingTemplate = document.querySelector('#setting-template');
const pagesById = new Map();
const photosById = new Map();
const propGalleries = new Map();
const defaultCharacter = {
  id: 'mei',
  name: '昧',
  character: document.querySelector('#character-page'),
  research: document.querySelector('#research-page'),
  number: characterList.querySelector('a'),
};
const characters = [defaultCharacter];

let activeCharacter;
let activePage;
let activePhoto;
let imageReturn;
let displayedHash;
let sourcesDefaultOpen;
let closingPhoto = false;
let thumbnailGallery;
let pendingViewerImage;
let zoom = 1;
let panStart;
let selectedCoverScene;
let activeCoverView;
history.scrollRestoration = 'manual';

function makeElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function createPhoto(photo, imageId, label) {
  const button = makeElement('button', '', 'photo');
  button.type = 'button';
  button.dataset.image = imageId;
  button.setAttribute('aria-label', '放大' + label);
  const image = makeElement('img');
  image.src = photo.src;
  image.alt = photo.alt;
  image.draggable = false;
  image.width = photo.width;
  image.height = photo.height;
  image.loading = 'lazy';
  image.decoding = 'async';
  button.append(image);
  return button;
}

for (const view of coverViews) {
  view.photo = createPhoto(view, 'panorama-' + view.id, view.title);
  view.photo.dataset.coverRoute = view.id;
  view.photo.dataset.panorama = '';
  view.photo.dataset.thumbnail = [...coverViewLinks].find(link => link.hash === '#' + view.id).querySelector('img').getAttribute('src');
  coverPanoramas.append(view.photo);
  photosById.set(view.photo.dataset.image, view.photo);
  for (const scene of view.scenes) {
    const marker = makeElement('button', '', 'cover-marker');
    marker.type = 'button';
    marker.style.left = scene.x + '%';
    marker.style.top = scene.y + '%';
    marker.setAttribute('aria-label', scene.name);
    marker.setAttribute('aria-controls', coverNote.id);
    marker.setAttribute('aria-expanded', 'false');
    marker.append(makeElement('span', scene.name));
    marker.addEventListener('click', () => {
      if (scene !== selectedCoverScene) {
        selectCoverScene(scene);
      } else if (scene.photo && photosById.has(scene.photo.dataset.image)) {
        openPhoto(scene.photo, marker);
      } else {
        closeCoverNote();
      }
    });
    scene.marker = marker;
  }
}
for (const scene of coverScenes) {
  for (const shot of [scene, ...(scene.additionalPhotos ?? [])]) {
    const src = '场景概念/陶寺_封面分镜/' + shot.file + '.png';
    shot.photo = createPhoto({ src, alt: shot.alt, width: shot.width ?? 1672, height: 941 }, 'taosi-' + shot.id, shot.name);
    shot.photo.dataset.coverRoute = 'cover';
    coverGallery.append(shot.photo);
    photosById.set(shot.photo.dataset.image, shot.photo);
  }
}
pagesById.set(cover.id, { page: cover, character: null });

function showCoverView(view) {
  if (activeCoverView === view) return;
  activeCoverView = view;
  selectCoverScene();
  cover.querySelector('#cover-title').textContent = view.title;
  cover.querySelector('.cover-viewpoint').textContent = view.subtitle;
  coverHint.textContent = view.hint;
  coverImage.alt = view.alt;
  coverImage.width = view.width;
  coverImage.height = view.height;
  coverImage.setAttribute('src', view.src);
  coverMap.style.setProperty('--cover-ratio', view.width + ' / ' + view.height);
  coverMarkers.replaceChildren(...view.scenes.map(scene => scene.marker));
  for (const link of coverViewLinks) {
    if (link.hash === '#' + view.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  coverPreview.hidden = !photosById.has(view.photo.dataset.image);
}

function selectCoverScene(scene) {
  selectedCoverScene?.marker.setAttribute('aria-expanded', 'false');
  selectedCoverScene = scene;
  coverHint.hidden = Boolean(scene);
  coverNote.hidden = !scene;
  if (!scene) return;
  scene.marker.setAttribute('aria-expanded', 'true');
  coverNote.querySelector('h2').textContent = scene.name;
  coverNote.querySelector('p').textContent = scene.text;
  coverOpen.hidden = !scene.photo || !photosById.has(scene.photo.dataset.image);
  coverReferences.hidden = !scene.references;
  coverNote.classList.toggle('has-reference', Boolean(scene.references));
  const links = (scene.references ?? []).map(([label, href]) => {
    const link = makeElement('a', label);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener';
    return link;
  });
  coverReferences.replaceChildren(...links);
}

function closeCoverNote() {
  selectedCoverScene?.marker.focus({ preventScroll: true });
  selectCoverScene();
}

cover.querySelector('.cover-clear').addEventListener('click', closeCoverNote);
coverOpen.addEventListener('click', () => {
  const photo = selectedCoverScene?.photo;
  if (photo && photosById.has(photo.dataset.image)) openPhoto(photo, coverOpen);
});
coverPreview.addEventListener('click', () => {
  const photo = activeCoverView.photo;
  if (photosById.has(photo.dataset.image)) openPhoto(photo, coverPreview);
});

function appendSources(grid, sources) {
  for (const source of sources) {
    const block = makeElement('div');
    const text = makeElement('p', source.text);
    if (source.href) {
      const link = makeElement('a', source.label);
      link.href = source.href;
      link.target = '_blank';
      link.rel = 'noopener';
      text.append(' ', link);
    }
    block.append(makeElement('h3', source.title), text);
    grid.append(block);
  }
  grid.closest('details').hidden = !sources.length;
}

function appendProp(gallery, prop, characterId) {
  const card = makeElement('article', '', 'prop-card');
  const photo = createPhoto(prop, characterId + '-' + prop.id, prop.name);
  const copy = makeElement('div', '', 'prop-copy');
  const description = makeElement('dl');
  card.id = characterId + '-prop-' + prop.id;
  description.append(makeElement('dt', '识别细节'), makeElement('dd', prop.detail));
  if (prop.reference) {
    const reference = makeElement('dd', prop.reference.text);
    const link = makeElement('a', prop.reference.label);
    link.href = prop.reference.href;
    link.target = '_blank';
    link.rel = 'noopener';
    reference.append(' ', link);
    description.append(makeElement('dt', '历史参照'), reference);
  }
  copy.append(makeElement('h2', prop.name), makeElement('p', prop.chapter, 'chapter'), description);
  card.append(photo, copy);
  gallery.append(card);
}

function addCharacter(data) {
  const fragment = settingTemplate.content.cloneNode(true);
  const [character, research] = fragment.querySelectorAll('[data-page]');
  character.id = data.id;
  character.dataset.character = data.id;
  character.querySelector('.role').textContent = data.role;
  character.querySelector('.bio').textContent = data.bio;
  const gallery = character.querySelector('.gallery');
  const hasBust = data.images.some(photo => photo.id === 'bust');
  for (const photo of data.images) {
    const figure = makeElement('figure');
    const button = createPhoto(photo, data.id + '-' + photo.id, photo.label);
    if (hasBust) {
      figure.dataset.imageKind = photo.id;
      const caption = makeElement('span', photo.caption ?? photo.label, 'character-image-caption');
      caption.setAttribute('aria-hidden', 'true');
      button.append(caption);
    }
    figure.append(button);
    gallery.append(figure);
  }
  gallery.classList.toggle('single-image', data.images.length === 1);
  appendSources(character.querySelector('.source-grid'), data.sources);
  stage.insertBefore(character, imageViewer);

  const hasProps = data.props.length > 0;
  if (hasProps) {
    research.id = data.id + '-props';
    research.dataset.character = data.id;
    const propGallery = research.querySelector('.prop-gallery');
    propGallery.style.setProperty('--prop-count', data.props.length);
    for (const prop of data.props) appendProp(propGallery, prop, data.id);
    stage.insertBefore(research, imageViewer);
  }

  const index = characters.length + 1;
  const number = makeElement('a', String(index), 'number');
  number.href = '#' + character.id;
  number.setAttribute('aria-label', '人物 ' + index + '，' + data.name);
  const item = makeElement('li');
  item.append(number);
  characterList.append(item);
  characters.push({ id: data.id, name: data.name, character, research: hasProps ? research : null, number });
}

for (const data of (window.characterSettings ?? [])) {
  if (data.images.length) addCharacter(data);
}

for (const character of characters) {
  const poses = window.characterPoses?.[character.id];
  if (!poses?.length) continue;
  const gallery = character.character.querySelector('.gallery');
  const extras = makeElement('div');
  extras.hidden = true;
  for (const pose of poses) {
    extras.append(createPhoto(pose, character.id + '-' + pose.id, pose.label));
  }
  const portrait = gallery.querySelector('[data-image-kind="portrait"]') ?? gallery.firstElementChild;
  gallery.insertBefore(extras, portrait?.nextElementSibling ?? null);
}

function updatePropNavigation(gallery) {
  const navigation = propGalleries.get(gallery);
  if (!navigation || !gallery.clientWidth) return;
  const { scrollLeft, scrollWidth, clientWidth } = gallery;
  const [previous, next] = navigation.querySelectorAll('button');
  navigation.hidden = scrollWidth <= clientWidth + 1;
  previous.disabled = scrollLeft <= 1;
  next.disabled = scrollLeft + clientWidth >= scrollWidth - 1;
}

function shiftProps(gallery, direction) {
  const [first, second] = gallery.children;
  if (!second) return;
  const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  gallery.scrollBy({
    left: direction * step,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
}

const galleryObserver = new ResizeObserver((entries) => {
  for (const {target} of entries) updatePropNavigation(target);
});

for (const character of characters) {
  for (const page of [character.character, character.research].filter(Boolean)) {
    pagesById.set(page.id, { page, character });
    for (const photo of page.querySelectorAll('[data-image]')) photosById.set(photo.dataset.image, photo);
    const gallery = page.querySelector('.prop-gallery');
    if (!gallery) continue;
    const navigation = page.querySelector('.prop-navigation');
    const [previous, next] = navigation.querySelectorAll('button');
    propGalleries.set(gallery, navigation);
    previous.addEventListener('click', () => shiftProps(gallery, -1));
    next.addEventListener('click', () => shiftProps(gallery, 1));
    gallery.addEventListener('scroll', () => updatePropNavigation(gallery), { passive: true });
    galleryObserver.observe(gallery);
  }
}

function getGalleryPhotos(gallery) {
  return [...gallery.querySelectorAll('[data-image]')].filter(photo => photosById.has(photo.dataset.image));
}

function renderThumbnails(photo) {
  const gallery = photo.closest('[data-gallery]');
  if (gallery !== thumbnailGallery) {
    const items = getGalleryPhotos(gallery);
    thumbnailGallery = gallery;
    viewerThumbnails.hidden = items.length < 2;
    viewerThumbnails.replaceChildren();
    if (!viewerThumbnails.hidden) {
      for (const item of items) {
        const thumb = makeElement('button', '', 'viewer-thumb');
        thumb.type = 'button';
        thumb.dataset.viewPhoto = item.dataset.image;
        const label = item.getAttribute('aria-label').replace(/^放大/, '');
        thumb.setAttribute('aria-label', label);
        thumb.title = label;
        const picture = makeElement('img');
        picture.src = item.dataset.thumbnail ?? item.querySelector('img').getAttribute('src');
        picture.alt = '';
        picture.draggable = false;
        picture.decoding = 'async';
        thumb.append(picture);
        viewerThumbnails.append(thumb);
      }
    }
  }
  for (const thumb of viewerThumbnails.children) {
    if (thumb.dataset.viewPhoto === photo.dataset.image) {
      thumb.setAttribute('aria-current', 'true');
      const strip = viewerThumbnails.getBoundingClientRect();
      const item = thumb.getBoundingClientRect();
      viewerThumbnails.scrollLeft += Math.min(item.left - strip.left, 0) + Math.max(item.right - strip.right, 0);
    } else {
      thumb.removeAttribute('aria-current');
    }
  }
}

function fitViewerImage() {
  const image = viewerCanvas.firstElementChild;
  if (!image || imageViewer.hidden) return;
  const width = image.naturalWidth;
  const height = image.naturalHeight;
  const { clientWidth, clientHeight } = viewerViewport;
  const scale = Math.min(clientWidth / width, clientHeight / height, 1) * zoom;
  image.style.width = width * scale + 'px';
  image.style.height = height * scale + 'px';
  const overflowX = viewerViewport.scrollWidth - clientWidth;
  const overflowY = viewerViewport.scrollHeight - clientHeight;
  viewerViewport.toggleAttribute('data-pannable', overflowX > 1 || overflowY > 1);
  viewerViewport.scrollTo(overflowX / 2, overflowY / 2);
}

function setViewerZoom(scale) {
  zoom = scale;
  const percent = Math.round(scale * 100) + '%';
  viewerZoom.textContent = percent;
  viewerZoom.setAttribute('aria-label', '图片缩放 ' + percent);
  viewerZoom.setAttribute('aria-pressed', String(scale > 1));
  viewerZoom.title = scale > 1 ? '恢复至 100%' : '放大至 150%';
  fitViewerImage();
}

async function showViewerPhoto(photo) {
  const source = photo.querySelector('img');
  const image = makeElement('img', '', 'viewer-photo');
  pendingViewerImage = image;
  image.alt = source.alt;
  image.draggable = false;
  image.src = source.getAttribute('src');
  try {
    await image.decode();
  } catch {
    if (pendingViewerImage === image) removeFailedPhoto(photo);
    return;
  }
  if (pendingViewerImage !== image) return;
  viewerCanvas.replaceChildren(image);
  viewerZoom.hidden = false;
  setViewerZoom(1);
  if (!viewerSceneTitle.hidden) {
    const label = photo.getAttribute('aria-label').replace(/^放大/, '');
    viewerSceneTitle.textContent = label + (photo.hasAttribute('data-panorama') ? ' · 全景' : '');
  }
}

function selectViewerPhoto(photo) {
  if (photo && photo !== activePhoto && !closingPhoto) {
    navigate('#image-' + photo.dataset.image, history.state, true);
  }
}

function displayLocation() {
  closingPhoto = false;
  displayedHash = location.hash;
  const id = location.hash.slice(1);
  const photo = id.startsWith('image-') ? photosById.get(id.slice(6)) : undefined;
  const coverView = coverViews.find(view => view.id === (photo?.dataset.coverRoute ?? (id || 'cover')));
  const target = document.getElementById(id);
  const container = (photo ?? target)?.closest('[data-page]');
  const {page, character} = pagesById.get(container?.id) ?? pagesById.get(coverView ? cover.id : defaultCharacter.character.id);
  const previousPage = activePage;
  const previousPhoto = activePhoto;
  const switchedCharacter = activeCharacter !== character;
  const restoreTabFocus = pageTabs.contains(document.activeElement) && page !== previousPage;
  const currentTab = page === character?.character ? characterTab : researchTab;

  activePage = page;
  activePhoto = photo;
  activeCharacter = character;
  if (character && switchedCharacter) {
    characterTitle.textContent = character.name;
    pageTabs.setAttribute('aria-label', character.name + '的设定页');
    characterTab.href = '#' + character.character.id;
    researchTab.hidden = !character.research;
    if (character.research) researchTab.href = '#' + character.research.id;
    const sources = character.character.querySelector('.sources');
    if (sources && sourcesDefaultOpen !== undefined && !sources.dataset.userToggled) sources.open = sourcesDefaultOpen;
  }
  if (switchedCharacter) {
    if (character) document.title = character.name + ' · 人物美术设定 | 尧墟·双城骨歌';
    for (const item of characters) {
      if (item === character) item.number.setAttribute('aria-current', 'page');
      else item.number.removeAttribute('aria-current');
    }
    if (character) brand.removeAttribute('aria-current');
    else brand.setAttribute('aria-current', 'page');
  }
  if (page === cover) {
    const view = coverView ?? coverViews[0];
    document.title = view.title + ' | 尧墟·双城骨歌';
    if (!photo) showCoverView(view);
  }
  for (const item of pagesById.values()) item.page.hidden = Boolean(photo) || item.page !== page;
  if (!photo) {
    for (const image of page.querySelectorAll('img[loading="lazy"]')) {
      if (!image.closest('[hidden]')) image.loading = 'eager';
    }
  }
  for (const tab of [characterTab, researchTab]) {
    if (character && tab === currentTab) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  pageHeader.hidden = !character || Boolean(photo);
  imageViewer.hidden = !photo;
  viewerSceneTitle.hidden = !photo || (page !== cover && !photo.closest('.gallery')?.querySelector('[data-image-kind]'));

  if (photo) {
    if (photo !== previousPhoto) {
      renderThumbnails(photo);
      showViewerPhoto(photo);
    }
    if (!previousPhoto || previousPage !== page) {
      viewerClose.focus({ preventScroll: true });
    }
    return;
  }

  pendingViewerImage = undefined;
  viewerCanvas.replaceChildren();
  viewerZoom.hidden = true;
  viewerSceneTitle.textContent = '';
  if (previousPhoto && previousPage === page) {
    const gallery = previousPhoto.closest('[data-gallery]');
    if (page === cover && !selectedCoverScene) {
      selectCoverScene(coverScenes.find(scene =>
        scene.photo === previousPhoto || scene.additionalPhotos?.some(shot => shot.photo === previousPhoto)));
    }
    const opener = imageReturn?.photo.isConnected ? imageReturn.photo
      : page === cover ? (previousPhoto.hasAttribute('data-panorama') ? coverPreview
        : coverOpen.hidden ? selectedCoverScene?.marker : coverOpen)
      : previousPhoto.offsetParent ? previousPhoto
      : gallery?.querySelector(':scope > figure [data-image], .prop-card [data-image]');
    opener?.focus({ preventScroll: true });
    if (imageReturn) {
      imageReturn.gallery.scrollLeft = imageReturn.galleryLeft;
      window.scrollTo(0, imageReturn.scrollY);
    } else {
      opener?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  } else if (target && target !== page && page.contains(target)) {
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  } else {
    window.scrollTo(0, 0);
    if (restoreTabFocus) currentTab.focus({ preventScroll: true });
  }
  imageReturn = undefined;
  const gallery = page.querySelector('.prop-gallery');
  if (gallery) requestAnimationFrame(() => updatePropNavigation(gallery));
}

function navigate(hash, state = null, replace = false) {
  if (location.hash !== hash) {
    if (replace) history.replaceState(state, '', hash);
    else history.pushState(state, '', hash);
  }
  displayLocation();
}

function shiftCharacter(direction) {
  const next = characters[characters.indexOf(activeCharacter) + direction];
  if (next) navigate('#' + next.character.id);
}

function closePhoto() {
  if (!activePhoto || closingPhoto) return;
  if (history.state?.openedImage) {
    closingPhoto = true;
    history.back();
  } else {
    navigate('#' + (activePhoto.dataset.coverRoute ?? activePage.id), null, true);
  }
}

function openPhoto(photo, opener = photo) {
  const gallery = photo.closest('[data-gallery]');
  imageReturn = { photo: opener, gallery, galleryLeft: gallery.scrollLeft, scrollY: window.scrollY };
  navigate('#image-' + photo.dataset.image, { openedImage: true });
}

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element) || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const link = event.target.closest('a[href^="#"]');
  if (link) {
    event.preventDefault();
    navigate(link.hash);
    if (link === brand && selectedCoverScene) {
      selectCoverScene();
      brand.focus({ preventScroll: true });
    }
    return;
  }
  const photo = event.target.closest('[data-image]');
  if (photo && !photo.disabled) openPhoto(photo);
});

function removeFailedPhoto(photo) {
  if (!photo || !photosById.has(photo.dataset.image)) return;
  const gallery = photo.closest('[data-gallery]');
  const wasCurrent = activePhoto === photo;
  const refreshThumbnails = gallery === thumbnailGallery;
  photosById.delete(photo.dataset.image);
  const item = photo.closest('figure, .prop-card') ?? photo;
  item.remove();
  if (gallery === coverGallery) {
    if (selectedCoverScene?.photo === photo) coverOpen.hidden = true;
  } else if (gallery === coverPanoramas) {
    if (activeCoverView?.photo === photo) coverPreview.hidden = true;
  } else if (gallery.classList.contains('prop-gallery')) {
    gallery.style.setProperty('--prop-count', gallery.children.length);
    updatePropNavigation(gallery);
    const character = pagesById.get(gallery.closest('[data-page]').id).character;
    if (!gallery.children.length) {
      character.research = null;
      if (character === activeCharacter) researchTab.hidden = true;
      if (activePage.contains(gallery)) {
        thumbnailGallery = null;
        navigate('#' + character.character.id, null, true);
        return;
      }
    }
  } else {
    gallery.classList.toggle('single-image', gallery.querySelectorAll(':scope > figure').length <= 1);
  }
  if (!refreshThumbnails) return;
  thumbnailGallery = null;
  if (wasCurrent) {
    const fallback = getGalleryPhotos(gallery)[0];
    if (fallback) selectViewerPhoto(fallback);
    else closePhoto();
  } else if (activePhoto) {
    renderThumbnails(activePhoto);
  }
}

for (const image of stage.querySelectorAll('[data-image] img')) {
  image.addEventListener('error', () => {
    removeFailedPhoto(image.closest('[data-image]'));
  });
}

viewerClose.addEventListener('click', closePhoto);
viewerZoom.addEventListener('click', () => setViewerZoom(zoom === 1 ? 1.5 : 1));
new ResizeObserver(fitViewerImage).observe(viewerViewport);
viewerViewport.addEventListener('pointerdown', (event) => {
  if (event.pointerType !== 'mouse' || event.button !== 0 || !viewerViewport.hasAttribute('data-pannable')) return;
  panStart = {
    x: event.clientX + viewerViewport.scrollLeft,
    y: event.clientY + viewerViewport.scrollTop,
  };
  viewerViewport.setPointerCapture(event.pointerId);
  viewerViewport.setAttribute('data-dragging', '');
});
viewerViewport.addEventListener('pointermove', (event) => {
  if (panStart && viewerViewport.hasPointerCapture(event.pointerId)) {
    viewerViewport.scrollTo(panStart.x - event.clientX, panStart.y - event.clientY);
  }
});
viewerViewport.addEventListener('lostpointercapture', () => {
  panStart = undefined;
  viewerViewport.removeAttribute('data-dragging');
});
viewerThumbnails.addEventListener('click', (event) => {
  const thumb = event.target.closest('[data-view-photo]');
  if (thumb) selectViewerPhoto(photosById.get(thumb.dataset.viewPhoto));
});
viewerThumbnails.addEventListener('error', (event) => {
  const photo = photosById.get(event.target.closest('[data-view-photo]')?.dataset.viewPhoto);
  const source = photo?.querySelector('img').getAttribute('src');
  if (photo?.dataset.thumbnail && event.target.getAttribute('src') !== source) {
    event.target.src = source;
  } else {
    removeFailedPhoto(photo);
  }
}, true);
for (const sources of stage.querySelectorAll('.sources')) {
  sources.querySelector('summary').addEventListener('click', () => { sources.dataset.userToggled = ''; });
}

new ResizeObserver(([entry]) => {
  const open = entry.contentRect.width >= 1001 && entry.contentRect.height >= 692;
  if (open === sourcesDefaultOpen) return;
  sourcesDefaultOpen = open;
  for (const sources of stage.querySelectorAll('.sources:not([data-user-toggled])')) sources.open = open;
}).observe(stage);

document.addEventListener('pointerdown', () => {
  document.documentElement.dataset.input = 'pointer';
}, { capture: true, passive: true });
window.addEventListener('popstate', displayLocation);
window.addEventListener('hashchange', () => {
  if (location.hash !== displayedHash) displayLocation();
});

window.addEventListener('keydown', (event) => {
  if (closingPhoto || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
  delete document.documentElement.dataset.input;
  if (activePhoto && event.key === 'Escape') {
    event.preventDefault();
    closePhoto();
    return;
  }
  if (activePage === cover && !activePhoto && event.key === 'Escape' && selectedCoverScene) {
    event.preventDefault();
    closeCoverNote();
    return;
  }
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  const offset = event.key === 'ArrowRight' ? 1 : -1;
  if (event.target instanceof Element && event.target.closest('.prop-navigation')) {
    const gallery = activePage.querySelector('.prop-gallery');
    if (gallery) {
      event.preventDefault();
      shiftProps(gallery, offset);
    }
  } else if (activePhoto) {
    const gallery = getGalleryPhotos(activePhoto.closest('[data-gallery]'));
    const index = gallery.indexOf(activePhoto);
    const next = gallery[(index + offset + gallery.length) % gallery.length];
    event.preventDefault();
    selectViewerPhoto(next);
    if (viewerThumbnails.contains(event.target)) {
      viewerThumbnails.querySelector('[aria-current="true"]')?.focus({ preventScroll: true });
    }
  } else if (event.target instanceof Element && event.target.closest('.page-tabs')) {
    const next = activePage === activeCharacter.character ? activeCharacter.research : activeCharacter.character;
    if (next) {
      event.preventDefault();
      navigate('#' + next.id);
    }
  } else if (activeCharacter) {
    event.preventDefault();
    shiftCharacter(offset);
    if (characterNav.contains(event.target)) activeCharacter.number.focus({ preventScroll: true });
  }
});

displayLocation();
