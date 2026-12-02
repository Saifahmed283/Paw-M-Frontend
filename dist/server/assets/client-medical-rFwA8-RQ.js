import { n as api } from "./api-CbnsmbxW.js";
// src/lib/client-medical.ts
async function markNotificationRead(id) {
	return api.patch(`/me/notifications/${id}/read`);
}
async function getMyProfile() {
	return api.get("/me");
}
async function getPets() {
	return api.get("/pets");
}
async function createPet(input) {
	return api.post("/pets", input);
}
async function deletePet(id) {
	await api.delete(`/pets/${id}`);
}
async function getPetHistory(id) {
	return api.get(`/pets/${id}/history`);
}
async function getPrescription(id) {
	return api.get(`/prescriptions/${id}`);
}
async function listPrescriptions(params) {
	const q = new URLSearchParams();
	if (params?.petId) q.set("petId", params.petId);
	if (params?.status) q.set("status", params.status);
	return api.get(`/prescriptions${q.size ? `?${q.toString()}` : ""}`);
}
async function listUpcomingPrescriptionFollowUps(days = 7) {
	return api.get(`/prescriptions/follow-ups/upcoming?days=${days}`);
}
async function createPrescription(input) {
	return api.post("/prescriptions", input);
}
async function updatePrescription(id, patch) {
	return api.patch(`/prescriptions/${id}`, patch);
}
async function verifyRxCode(code) {
	return api.get(`/prescriptions/verify?code=${encodeURIComponent(code)}`);
}
async function saveBookingClinical(id, patch) {
	return api.patch(`/bookings/${id}/clinical`, patch);
}
export { getPetHistory as a, listPrescriptions as c, saveBookingClinical as d, updatePrescription as f, getMyProfile as i, listUpcomingPrescriptionFollowUps as l, createPrescription as n, getPets as o, verifyRxCode as p, deletePet as r, getPrescription as s, createPet as t, markNotificationRead as u };
