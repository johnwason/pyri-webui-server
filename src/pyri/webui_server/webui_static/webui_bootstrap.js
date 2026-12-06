// Start the WebUI: load Pyodide and the browser wheels (both installed by pyri-webui-install and served by
// pyri-webui-server), then run webui_bootstrap.py
async function webui_bootstrap() {
    const config_response = await fetch("/config", {cache: "no-store"});
    const config = await config_response.json();
    // packageBaseUrl: packages loaded by name come from the server too. Without it Pyodide downloads them from the
    // jsDelivr CDN, which the WebUI must not depend on.
    let pyodide = await loadPyodide({indexURL: "/pyodide/", packageBaseUrl: "/wheels/"});
    // The wheels include all the dependencies, so Pyodide does not need its package index
    await pyodide.loadPackage(config.wheels.map(w => "/wheels/" + encodeURIComponent(w)));
    const response = await fetch("webui_bootstrap.py", {cache: "no-store"});
    const webui_bootstrap_py = await response.text();
    pyodide.globals.set("webui_config_json", JSON.stringify(config));
    await pyodide.runPythonAsync(webui_bootstrap_py);
}

webui_bootstrap();
