import { v4 as uuid } from 'uuid'

export const local = () => {
	return localStorage.getItem('token') !== null
}

export const register = (username, email, password) => {
	{
		const users = JSON.parse(localStorage.getItem('users')) || []
		const newUser = {
			id: uuid(),
			username: username,
			password: password,
			email: email,
		}
		users.push(newUser)
		localStorage.setItem('users', JSON.stringify(users))
	}
}


export const login = (username, password) => {
	const users = JSON.parse(localStorage.getItem('users')) || []
	const user = users.find((u) => u.username === username && u.password === password)
	if (user) {
		const token = uuid()
		localStorage.setItem('token', token)
		window.location.href="/"
	} else {
		return null
	}
}
