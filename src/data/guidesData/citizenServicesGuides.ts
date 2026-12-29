import { Article } from "../guides";
import { servicesIdentityTravel } from "./servicesIdentityTravel";
import { servicesCivilProperty } from "./servicesCivilProperty";
import { servicesVehiclesUtilitiesLegal } from "./servicesVehiclesUtilitiesLegal";

export const citizenServicesGuides: Article[] = [
  ...servicesIdentityTravel,
  ...servicesCivilProperty,
  ...servicesVehiclesUtilitiesLegal
];
