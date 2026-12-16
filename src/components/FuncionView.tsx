import React from 'react';
import { ClinicaDental } from '../../clinica-dental/ClinicaDental';
import { TiendaDeportiva } from '../../tienda-deportiva/TiendaDeportiva';
import { EstudioDePiano } from '../../estudio-de-piano/EstudioDePiano';
import { SalonDeFiestas } from '../../salon-de-fiestas/SalonDeFiestas';
import { CafeteriaEspecialidad } from '../../cafeteria-especialidad/CafeteriaEspecialidad';
import { EntrenamientoNatacion } from '../../entrenamiento-natacion/EntrenamientoNatacion';
import { CentroDeEstetica } from '../../centro-de-estetica/CentroDeEstetica';
import { ViveroBotanico } from '../../vivero-botanico/ViveroBotanico';
import { BibliotecaComunitaria } from '../../biblioteca-comunitaria/BibliotecaComunitaria';
import { ComplejoDePadel } from '../../complejo-de-padel/ComplejoDePadel';
import { TallerMecanico } from '../../taller-mecanico/TallerMecanico';
import { ConsultorioNutricion } from '../../consultorio-nutricion/ConsultorioNutricion';
import { EscuelaDeIdiomas } from '../../escuela-de-idiomas/EscuelaDeIdiomas';
import { TiendaDeRopa } from '../../tienda-de-ropa/TiendaDeRopa';
import { PaseadorDePerros } from '../../paseador-de-perros/PaseadorDePerros';
import { EstudioFotografico } from '../../estudio-fotografico/EstudioFotografico';
import { Ferreteria } from '../../ferreteria/Ferreteria';
import { ClubDeAjedrez } from '../../club-de-ajedrez/ClubDeAjedrez';
import { Restaurante } from '../../restaurante/Restaurante';
import { BodegaDeVinos } from '../../bodega-de-vinos/BodegaDeVinos';

interface FuncionViewProps {
  id: number;
}

export const FuncionView: React.FC<FuncionViewProps> = ({ id }) => {
  switch (id) {
    case 1:
      return <ClinicaDental />;
    case 2:
      return <TiendaDeportiva />;
    case 3:
      return <EstudioDePiano />;
    case 4:
      return <SalonDeFiestas />;
    case 5:
      return <CafeteriaEspecialidad />;
    case 6:
      return <EntrenamientoNatacion />;
    case 7:
      return <CentroDeEstetica />;
    case 8:
      return <ViveroBotanico />;
    case 9:
      return <BibliotecaComunitaria />;
    case 10:
      return <ComplejoDePadel />;
    case 11:
      return <TallerMecanico />;
    case 12:
      return <ConsultorioNutricion />;
    case 13:
      return <EscuelaDeIdiomas />;
    case 14:
      return <TiendaDeRopa />;
    case 15:
      return <PaseadorDePerros />;
    case 16:
      return <EstudioFotografico />;
    case 17:
      return <Ferreteria />;
    case 18:
      return <ClubDeAjedrez />;
    case 19:
      return <Restaurante />;
    case 20:
      return <BodegaDeVinos />;
    default:
      return null;
  }
};
