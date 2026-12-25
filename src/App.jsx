import { useState, useRef, useEffect } from 'react'
import UserList from './components/userList';
import ImageGallery from './components/imageGallery';


const API_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const QUERY = "cats";

function App() {
	const [users, setUsers] = useState([]);

	const [name, setName] = useState("");
	const [email, setEmail] = useState("");

	function addUser() {
		if (!name || !email) return;

		const newUser = {
			id: users.length + 1,
			name,
			email
		};

		setUsers(prev => [...prev, newUser]);

		setName("");
		setEmail("");
	}

	function deleteUser(id) {
		setUsers(prev => prev.filter(user => user.id !== id));
	}

	useEffect(() => {
		fetch("https://jsonplaceholder.typicode.com/users")
			.then(res => res.json())
			.then(data => setUsers(data));
	}, []);

	const [images, setImages] = useState([]);
	const [page, setPage] = useState(1);

	async function fetchImages(currentPage) {
		const response = await fetch(
			`https://api.unsplash.com/search/photos?query=${QUERY}&page=${currentPage}&per_page=12`,
			{
				headers: {
					Authorization: `Client-ID ${API_KEY}`,
				},
			}
		);

		if (response.ok){
			const data = await response.json();
			setImages(prev => [...prev, ...data.results]);
		}

	}

	function loadMore() {
		const nextPage = page + 1;
		setPage(nextPage);
		fetchImages(nextPage);
	}

	useEffect(() => {
		fetchImages(1);
		console.log(API_KEY)
	}, []);

	return (
		<>
			<section className="w-3/4 justify-center bg-secondary rounded-xl mt-18 m-auto shadow-xl backdrop-blur-md text-xl">
				<div className="tabs tabs-border text-black p-2 border-accent rounded-xl">

					<input type="radio" name="my_tabs_2" className="tab" aria-label="User List" defaultChecked />
					<div className="tab-content bg-accent-content text-white p-2">
						<ul className="list rounded-box shadow-md">
							<span className='flex justify-between inset-end-full p-2'>
								<li className="p-4 pb-2 opacity-60 tracking-wide">CRUD with User List</li>
								<button className='btn btn-accent btn-square' onClick={() => document.getElementById('user_add_modal').showModal()}>
									<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
								</button>
							</span>

							<UserList users={users} onDelete={deleteUser} ></UserList>

						</ul>
					</div>

					<input type="radio" name="my_tabs_2" className="tab" aria-label="Image Gallery" />
					<div className="tab-content bg-accent-content p-4 text-white text-center">

						<ImageGallery images={images} ></ImageGallery>
						<div className='aura mt-2'>
							<button className='btn'
								onClick={loadMore}>
								Load More
							</button>
						</div>
					</div>

				</div>
				<dialog id="user_add_modal" className="modal">
					<div className="modal-box">
						<h3 className="font-bold text-lg">Add new user</h3>
						<p className="py-4">Enter the new user's info</p>
						<div className="modal-astion">
							<form className='flex flex-col gap-2' method="dialog">
								<input type="text" value={name} onChange={(e) => { setName(e.target.value) }} placeholder="Name" className="input" />
								<input type="text" value={email} onChange={(e) => { setEmail(e.target.value) }} placeholder="Email" className="input" />
								{/* if there is a button in form, it will close the modal */}
								<button className="btn" onClick={() => { addUser() }}>Add</button>
							</form>
						</div>
					</div>
				</dialog>
			</section>
		</>
	)
}

export default App
