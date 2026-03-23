const API = 'https://youtube138.p.rapidapi.com/channel/videos/?id=UCJ5v_MCY6GNUBTO8-D3XoAg&filter=videos_latest&hl=en&gl=US';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '1e79fb2174mshfd66281ee199310p1dac9bjsn3f6b1ae323b3',
		'x-rapidapi-host': 'youtube138.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
};
const content = null || document.querySelector('#content');

async function fetchData(urlApi) {
	const response = await fetch(urlApi, options);
	const data = await response.json();
	
	return data;
}

(async () => {
	try {
		const videos = await fetchData(API);
		let view = `
			${videos.contents.map(video => `
				<div class="group relative">
					<div class="w-full bg-gray-200 aspect-w-1 aspect-h-1 rounded-md overflow-hidden group-hover:opacity-75 lg:aspect-none">
						<img src="${video.video.thumbnails[0].url}" alt="${video.video.videoId}" class="w-full">
					</div>
					<div class="mt-4 flex justify-between">
						<h3 class="text-sm text-gray-700">
							<span aria-hidden="true" class="absolute inset-0"></span>
							${video.video.title}
						</h3>
					</div>
				</div>
			`).slice(0, 4).join('')}
		`;
		
		content.innerHTML = view;
	}
	catch (error) {
		console.log(error);
	}
})();