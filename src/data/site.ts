export const site = {
	name: 'Staircase',
	phone: '+7 (999) 123-45-67',
	email: 'info@staircase.ru',
	tagline: 'Лестницы и крыльцо из ДПК',
} as const;

export const nav = [
	{ href: '/lestnicy-iz-dpk/', label: 'Лестницы' },
	{ href: '/krylco-iz-dpk/', label: 'Крыльцо' },
	{ href: '/stupeni-iz-dpk/', label: 'Ступени' },
	{ href: '/metallokarkas/', label: 'Металлокаркас' },
	{ href: '/perila/', label: 'Перила' },
	{ href: '/ceny/', label: 'Цены' },
	{ href: '/raboty/', label: 'Работы' },
] as const;

export const services = [
	{
		href: '/lestnicy-iz-dpk/',
		title: 'Лестницы из ДПК',
		description: 'Уличные и входные лестницы с долговечным покрытием',
		image: '/images/lestnicy.jpg',
	},
	{
		href: '/krylco-iz-dpk/',
		title: 'Крыльцо из ДПК',
		description: 'Стильный вход в дом, устойчивый к погоде',
		image: '/images/krylco.jpg',
	},
	{
		href: '/stupeni-iz-dpk/',
		title: 'Ступени из ДПК',
		description: 'Нескользящие ступени для террас и лестниц',
		image: '/images/stupeni.jpg',
	},
	{
		href: '/metallokarkas/',
		title: 'Металлокаркас',
		description: 'Прочный каркас с антикоррозийной обработкой',
		image: '/images/metallokarkas.jpg',
	},
	{
		href: '/perila/',
		title: 'Перила',
		description: 'Безопасные ограждения из ДПК и металла',
		image: '/images/perila.jpg',
	},
] as const;

export const advantages = [
	{ title: 'До 25 лет службы', text: 'ДПК не гниёт, не трескается и не требует покраски' },
	{ title: 'Монтаж под ключ', text: 'Проектирование, изготовление и установка на объекте' },
	{ title: 'Индивидуальный расчёт', text: 'Подберём конфигурацию под ваш участок и бюджет' },
	{ title: 'Гарантия качества', text: 'Контроль на каждом этапе — от замера до сдачи' },
] as const;

export const gallery = [
	{ src: '/images/gallery-1.jpg', alt: 'Современный дом с террасой', tag: 'Терраса' },
	{ src: '/images/gallery-2.jpg', alt: 'Интерьер с лестницей', tag: 'Интерьер' },
	{ src: '/images/gallery-3.jpg', alt: 'Частный дом с крыльцом', tag: 'Крыльцо' },
	{ src: '/images/gallery-4.jpg', alt: 'Вилла с бассейном', tag: 'Перила' },
	{ src: '/images/gallery-5.jpg', alt: 'Светлый интерьер', tag: 'Лестница' },
	{ src: '/images/gallery-6.jpg', alt: 'Загородный дом', tag: 'Крыльцо' },
] as const;

export const prices = [
	{ name: 'Ступени из ДПК', from: '3 500', unit: '₽ / шт.' },
	{ name: 'Лестница (металлокаркас + ДПК)', from: '85 000', unit: '₽' },
	{ name: 'Крыльцо под ключ', from: '120 000', unit: '₽' },
	{ name: 'Перила', from: '4 500', unit: '₽ / п.м.' },
] as const;
