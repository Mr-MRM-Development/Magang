import "./export.css"
import { mainActivityData } from "../App"

function ExportForm() {

}

function LoadExportForm() {
    return (
        <div className="card export-form hide" id="exportForm">
            <h1 className="card-heading">Export Data Table</h1>
            <input type="text" placeholder="PDF Or File Name" id="pdfName" />
            <div className="preview">
                <table id="exportTable">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Notes</th>
                            <th>Created At</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            mainActivityData.map((row, i) => {
                                return (
                                    <tr key={i}>
                                        {
                                            row.map((col, j) => {
                                                return (<td>{col}</td>)
                                            })
                                        }
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
            <div className="flexbutton">
                <button onClick={() => {downloadPDF()}}>Download PDF</button>
                <button onClick={() => {printTable()}}>Print Table</button>
                <button onClick={() => {hideExportForm()}}>Cancel</button>
            </div>
        </div>
    )
}

function downloadPDF() {
    const element = document.getElementById("exportTable");

    const fileNameInput = document.getElementById("pdfName");

    html2pdf().from(element).save(fileNameInput.value);
}

function printTable() {
    
}

function hideExportForm() {
    const exportForm = document.querySelector(".export-form");
    exportForm.classList.add("hide")
}

function showExportForm() {
    const exportForm = document.querySelector(".export-form");
    exportForm.classList.remove("hide")
}

export {LoadExportForm, showExportForm}