import { useState } from "react"

export default function Filter() {
    const [search, setSearch] = useState("")
    const [sort, setSort] = useState("option1")

    return  <div className="container-fluid py-4">
                <div className="row">
                    <div className="col-12 col-md-8">
                        <div className="input-group border border-dark rounded">
                            <span className="input-group-text">
                                <i className="bi bi-search"></i>
                            </span>
                            <input
                                type="search" className="form-control"
                                value={search} onChange={e => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="col-12 col-md-4 pt-3 pt-md-0 row">
                        <div className="text-end col-4">
                            <span className="fw-semibold">Trier par:</span>
                        </div>
                        <div className="col-8 sort-select">
                            <select value={sort} onChange={e => setSort(e.target.value)}>
                                <option value="option1">Option 1</option>
                                <option value="option2">Option 2</option>
                                <option value="option3">Option 3</option>
                                <option value="option4">Option 4</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
}