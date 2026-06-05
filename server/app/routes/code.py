from fastapi import APIRouter
from pydantic import BaseModel
import subprocess
import tempfile
import os
import shutil

router = APIRouter()


class CodeRequest(BaseModel):

    code: str
    language: str
    input: str = ""

@router.post("/run")
def run_code(data: CodeRequest):

    try:

        # =========================
        # PYTHON
        # =========================

        if data.language == "python":

            with tempfile.NamedTemporaryFile(
                delete=False,
                suffix=".py",
                mode="w"
            ) as temp:

                temp.write(data.code)

                temp_path = temp.name

            result = subprocess.run(
                ["python", temp_path],
                input=data.input,
                capture_output=True,
                text=True,
                timeout=5
            )

            os.remove(temp_path)

            return {
                "output": result.stdout,
                "error": result.stderr
            }

        # =========================
        # C
        # =========================

        elif data.language == "c":

            c_file = tempfile.NamedTemporaryFile(
                delete=False,
                suffix=".c",
                mode="w"
            )

            c_file.write(data.code)
            c_file.close()

            exe_file = c_file.name.replace(".c", ".exe")

            compile_result = subprocess.run(
                ["gcc", c_file.name, "-o", exe_file],
                capture_output=True,
                text=True,
                timeout=5
            )

            if compile_result.returncode != 0:

                os.remove(c_file.name)

                return {
                    "output": "",
                    "error": compile_result.stderr
                }

            run_result = subprocess.run(
                [exe_file],
                input=data.input,
                capture_output=True,
                text=True,
                timeout=5
            )

            os.remove(c_file.name)

            if os.path.exists(exe_file):
                os.remove(exe_file)

            return {
                "output": run_result.stdout,
                "error": run_result.stderr
            }

        # =========================
        # C++
        # =========================

        elif data.language == "cpp":

            cpp_file = tempfile.NamedTemporaryFile(
                delete=False,
                suffix=".cpp",
                mode="w"
            )

            cpp_file.write(data.code)
            cpp_file.close()

            exe_file = cpp_file.name.replace(".cpp", ".exe")

            compile_result = subprocess.run(
                ["g++", cpp_file.name, "-o", exe_file],
                capture_output=True,
                text=True,
                timeout=5
            )

            if compile_result.returncode != 0:

                os.remove(cpp_file.name)

                return {
                    "output": "",
                    "error": compile_result.stderr
                }

            run_result = subprocess.run(
                [exe_file],
                input=data.input,
                capture_output=True,
                text=True,
                timeout=5
            )

            os.remove(cpp_file.name)

            if os.path.exists(exe_file):
                os.remove(exe_file)

            return {
                "output": run_result.stdout,
                "error": run_result.stderr
            }

        # =========================
        # JAVA
        # =========================

        elif data.language == "java":

            folder = tempfile.mkdtemp()

            java_path = os.path.join(
                folder,
                "Main.java"
            )

            with open(java_path, "w") as f:
                f.write(data.code)

            compile_result = subprocess.run(
                ["javac", java_path],
                capture_output=True,
                text=True,
                timeout=5
            )

            if compile_result.returncode != 0:

                shutil.rmtree(folder)

                return {
                    "output": "",
                    "error": compile_result.stderr
                }

            run_result = subprocess.run(
                ["java", "-cp", folder, "Main"],
                input=data.input,
                capture_output=True,
                text=True,
                timeout=5
            )

            shutil.rmtree(folder)

            return {
                "output": run_result.stdout,
                "error": run_result.stderr
            }

        return {
            "output": "",
            "error": "Language not supported"
        }

    except subprocess.TimeoutExpired:

        return {
            "output": "",
            "error": "Code execution timed out"
        }

    except Exception as e:

        return {
            "output": "",
            "error": str(e)
        }
