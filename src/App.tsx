import { useEffect, useState } from 'react';
import { UsersResponse } from "./data"
import './App.css';

type UserRowProps = User & {
    onDeleteClick: () => void
}

const UserRow = ({ image, name, surname, country, onDeleteClick }: UserRowProps) => {
    return <tr className="row"><td><img src={image} alt={`${name} ${surname} avatar`} /></td><td>{name}</td><td>{surname}</td><td>{country}</td><td><button onClick={onDeleteClick}>delete</button></td></tr>
}

type User = {
    id: string,
    image: string,
    name: string,
    surname: string,
    country: string,
}

const by =<T extends Record<string, string>, K extends keyof T> (key: K)=> (left: T, right: T) => 
    left[key].localeCompare(right[key], 'en')

function UserList() {
    const [users, setUsers] = useState<User[]>([]);
    const [areRowsColored, setAreRowsColored] = useState(false)
    const [areRowsSortedByCountry, setAreRowsSortedByCountry] = useState(false)

    const [initialUsers, setInitialUsers] = useState<User[]>([]);

    useEffect(() => {
        fetch("https://randomuser.me/api/?results=100").then(res => res.json()).then((data: UsersResponse) => {
            // TODO: handle error

            const fetchedUsers = data.results.map(({ id:{name, value} ,picture: { thumbnail }, location: { country }, name: { first, last } }) => ({
                id: name + "-" + value + "-" + first + last,
                image: thumbnail,
                name: first,
                surname: last,
                country,
            }));

            setInitialUsers(fetchedUsers)
            setUsers(fetchedUsers)
        })
    }, [])

    const tableBodyClassName = areRowsColored ? "colored-rows" : "";

    const sortedUsers = areRowsSortedByCountry ? [...users].sort(by("country")) : users;

    const onDeleteRowClick = (id: string) => () => {
        setUsers((prev) => prev.filter((user)=> user.id !== id))
    }

    return (
        <>
            <button onClick={() => setAreRowsColored(prev => !prev)}>Colored rows</button>
            <button onClick={() => setAreRowsSortedByCountry(prev => !prev)}>Sort by country</button>
            <button onClick={() => setUsers(initialUsers)}>Restore the init state</button>

            <table width={'100%'}>
                <thead>
                    <tr>
                        <th>image</th>
                        <th>name</th>
                        <th>surname</th>
                        <th>country</th>
                        <th>delete</th>
                    </tr>
                </thead>
                <tbody className={tableBodyClassName}>
                    {sortedUsers.map((props) => <UserRow key={props.id} {...props} onDeleteClick={onDeleteRowClick(props.id)} />)}
                </tbody>
            </table>
        </>
    );
}


function App() {
    return (
        <div className="App">
            <h1>Interview task</h1>

            <UserList />
        </div>
    );
}

export default App;
