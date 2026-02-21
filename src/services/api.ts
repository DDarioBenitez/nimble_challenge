//Soy conciente que esta informacion deberia estar en un .env pero considerando que esun challenge y es un endpoint que funciona especificamente con mi correo no crei necesario añadir un .env para esto puesto que solo serian mas pasos a ejecutar para probar la app para el examinador
const BASE_URL = "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

async function getCandidateData(id: string = "benitez_trabaja@hotmail.com") {
    return await fetch(`${BASE_URL}/api/candidate/get-by-email?email=${id}`)
        .then((response) => response.json())
        .catch((error) => {
            return error;
        });
}

async function getJobsData() {
    return await fetch(`${BASE_URL}/api/jobs/get-list`)
        .then((response) => response.json())
        .catch((error) => {
            return error;
        });
}

async function submitApplication(candidateId: string, jobId: string, repoUrl: string, uuid: string, applicationId: string) {
    return await fetch(`${BASE_URL}/api/candidate/apply-to-job`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            uuid: uuid,
            jobId: jobId,
            candidateId: candidateId,
            repoUrl: repoUrl,
            applicationId: applicationId,
        }),
    })
        .then((response) => response.json())
        .catch((error) => {
            return error;
        });
}

export { getCandidateData, getJobsData, submitApplication };
