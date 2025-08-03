import React, { useEffect } from "react";

function MusicMenu({ activeItemInMenu }) {
  return (
    <table id="music-menu">
      <tbody>
        <tr>
          <th className="table-heading">
            Music <i className="fas fa-music"></i>
          </th>
        </tr>
        <tr data-option="allSongs">
          <td
            className={
              activeItemInMenu === 1 ? "active table-item" : "table-item"
            }
          >
            All Songs<i className="fas fa-chevron-right"></i>
          </td>
        </tr>
        <tr data-option="artists">
          <td
            className={
              activeItemInMenu === 2 ? "active table-item" : "table-item"
            }
          >
            Artists<i className="fas fa-chevron-right"></i>
          </td>
        </tr>
        <tr data-option="albums">
          <td
            className={
              activeItemInMenu === 3 ? "active table-item" : "table-item"
            }
          >
            Albums<i className="fas fa-chevron-right"></i>
          </td>
        </tr>
      </tbody>
    </table>
  );
}

export default MusicMenu;
