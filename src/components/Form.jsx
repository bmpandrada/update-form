import { useEffect } from "react";
import { useState } from "react";

const Form = () => {
    const [isForm, setForm] = useState({
        name:'',
        option: '',
    })

    const [isData, setData] = useState([]);
    const [isUpdate, setUpdate] = useState(null);

    useEffect(()=> {
        const fetchData = async () => {
            const res = await fetch('api/info');
            try {
                if(!res.ok) throw new Error('Data fetch request failed');
                const data = await res.json();
                setData(data)
                console.log(data);
            } catch (error) {
                console.error(error.message);  
            }finally {
                // setLoading(false);
            }
        }
        fetchData()
    },[])

    const handleChange = (e) => {
        setForm({
            ...isForm,
            [e.target.name]:e.target.value, 
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(!isForm.name) return alert('Name is required');
        if(isForm.option === '') return alert('Please select status');

        if(isUpdate !== null) {
            const oldData = isData.find((data)=> data.id === isUpdate);
            const res = await fetch(`api/info/${isUpdate}`, {
                method: 'PATCH',
                headers: {
                    'Content-type': 'application/json'
                },
                body: JSON.stringify({
                    ...oldData, ...isForm, updateAt: new Date().toISOString()
                })
            })
            const updatedItem = await res.json();
            console.log(updatedItem);
            const updateData = isData.map((u)=> (
                u.id === isUpdate ? updatedItem : u
            ))
            setData(updateData);
            setUpdate(null);
        }else {
            const res = await fetch('api/info', {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'},
            body: JSON.stringify({...isForm, createAt: new Date().toISOString()})
            })
            const newData = await res.json();
            setData([...isData, newData]);
            setForm({name:'', option:''}) 
        }
       
    }

    const handleDelete = async (id) => {
        try {
            await fetch(`api/info/${id}`, {
            method: "DELETE",
            });console.log(typeof id);

            const deleteData = isData.filter((d) => d.id !== id);
            setData(deleteData);
        } catch (error) {
            console.error("Delete error:", error);
        }
        };


      const handleUpdate = (id) => {
        const updateData = isData.find((f)=> f.id === id);

        setForm({
            name: updateData.name,
            option: updateData.option,
        })

        setUpdate(id);
    }

    const handleCancle = () => {
        setForm({name:'', option:''})
        setUpdate(null)
    }

    return ( 
        <>
        {
            isData && (
                <div className="max-w-4xl mx-auto my-10 p-5">
                    <h2 className="text-2xl font-bold text-center mb-5">Entries</h2>
                    {isData.length > 0 ? (
                        <table className="w-full text-left border border-gray-300">
                        <thead>
                            <tr className="bg-gray-200">
                                <th className="border border-gray-300 p-2">Name</th>
                                <th className="border border-gray-300 p-2">Status</th>
                                <th className="border border-gray-300 p-2">Created At</th>
                                <th className="border border-gray-300 p-2">Update At</th>
                                <th className="border border-gray-300 p-2">Option</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isData.map((data) => (
                                <tr key={data.id} className="hover:bg-gray-100">
                                    <td className="border border-gray-300 p-2">{data.name}</td>
                                    <td className="border border-gray-300 p-2">{data.option}</td>
                                    <td className="border border-gray-300 p-2">
                                        {new Date(data.createAt).toLocaleString()}
                                    </td>
                                    <td className="border border-gray-300 p-2">
                                        {data.updateAt && new Date(data.updateAt).toLocaleString() || 'No Update'}
                                    </td>
                                     <td className="border border-gray-300 p-2 space-x-2">
                                        <button onClick={()=>handleDelete(data.id)} className="bg-red-500 text-white rounded px-5 py-2">
                                            Delete
                                        </button>
                                        {isUpdate === data.id ? null : <button onClick={()=>handleUpdate(data.id)} className="bg-green-500 text-white rounded px-5 py-2">
                                            Edit
                                        </button>}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    ) : 'No entries found.'}
                </div>
            )
        }
        
        <div className="w-full max-w-full flex justify-center items-center">
            <form onSubmit={handleSubmit} className="max-w-md bg-slate-100 rounded shadow-2xl px-5 py-10">
                <label 
                    htmlFor="name"
                    className="w-full text-orange-500"> Name:</label>
                    <input 
                        type="name"
                        name="name"
                        id="name"
                        value={isForm.name}
                        onChange={handleChange}
                        className="border-b border-fuchsia-300 w-full" />

                <label 
                    htmlFor="name"
                    className="w-full text-orange-500"> Status:</label>
                <select name="option" id="option"
                        value={isForm.option}
                        onChange={handleChange}
                        className="border-b border-fuchsia-300 mb-5 flex">
                    <option value="" disabled> Select status</option>
                    <option value="shorlisted">Shorlisted</option>
                    <option value="pending">Pending</option>
                    <option value="selected">Selected</option>
                    <option value="rejected">Rejected</option>
                </select>

                <button className={`${isUpdate ? 'bg-green-500:hover bg-green-800' : 'bg-blue-500:hover bg-blue-800'} rounded px-5 py-2 text-white mr-2`}>
                   {isUpdate ? 'Update' : 'Submit'}
                </button>
                {isUpdate && (
                     <button type="button" onClick={handleCancle} className="bg-yellow-500  hover:bg-yellow-800 rounded px-5 py-2 text-white">
                   Cancel
                </button>
                )}
            </form>
        </div>
        </>
     );
}
 
export default Form;
