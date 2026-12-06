from RobotRaconteur.Client import *
import json
import asyncio
import traceback


async def bootstrap(config):
    try:
        RRN.SetLogLevelFromString("INFO")
        RR.SetPythonTracebackPrintExc(True)

        from pyri.webui_browser import PyriWebUIBrowser

        pyri_webui = PyriWebUIBrowser(loop, config)
        loop.create_task(pyri_webui.run())
    except:
        traceback.print_exc()


loop = asyncio.get_event_loop()
loop.create_task(bootstrap(json.loads(webui_config_json)))
