function App() {
    const dateNow = new Date();

    return (
        <div className="App">
            <h1>Hello, World!!!</h1>
            <h2>
                Current Date is{" "}
                {dateNow.toLocaleString("default", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                })}
            </h2>
        </div>
    );
}

export default App;
