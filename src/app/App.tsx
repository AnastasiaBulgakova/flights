import React, { useState } from "react";
import { useSelector } from "react-redux";

import image from "@/assets/logo.png";
import filterIcon from "@/assets/filter.png";
import closeIcon from "@/assets/close.svg";
import SideMenu from "@/widgets/SideMenu/SideMenu";
import FlightFilter from "@/widgets/FlightFilter/FlightFilter";
import Ticket from "@/widgets/Ticket/Ticket";
import ShowMore from "@/widgets/ShowMore/ShowMore";
import { RootSt } from "@/shared/services/store/store";
import "./App.scss";

const App: React.FC = () => {
  const [showFilters, setShowFilters] = useState(false);

  const filters = useSelector((state: RootSt) => state.filters);
  const tickets = useSelector((state: RootSt) => state.tickets.tickets);
  const isActive = Object.values(filters).some((value) => value);

  return (
    <>
      <div className="logo-wrapper">
        <img src={image} alt="logo" />
      </div>

      <div className="mobile-filter-toggle" onClick={() => setShowFilters(true)}>
        <img src={filterIcon} alt="filter icon" />
        <span>Фильтры</span>
      </div>

      {showFilters && (
        <div className="filter-modal">
          <div className="filter-modal-header">
            <span>Фильтры</span>
            <img src={closeIcon} alt="close" onClick={() => setShowFilters(false)} />
          </div>
          <SideMenu />
          <FlightFilter />
        </div>
      )}

      <div className="main-content">

        <div className="hidden">
          <SideMenu />
          </div>

          <div className="ticket__container">

          <div className="hidden">
          <FlightFilter/>
          </div>
            <div className="tickets">
            <Ticket />
            {!isActive && tickets.length !== 0 ? <NoResults /> : <ShowMore />}
            </div>
        </div>
      </div>
    </>
  );
};

const NoResults: React.FC = () => (
  <p style={{ width: "100%", textAlign: "center" }}>
    Рейсов, подходящих под заданные фильтры, не найдено
  </p>
);

export default App;
