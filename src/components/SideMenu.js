function SideMenu({ activeItemInMenu }) {
  return (
    <table id="side-menu">
      <tbody>
        <tr>
          <th className="table-heading">
            iPod <i className="fas fa-home"></i>
          </th>
        </tr>
        <tr data-option="coverflow">
          <td
            className={
              activeItemInMenu === 1 ? "active table-item" : "table-item"
            }
          >
            Coverflow<i className="fas fa-chevron-right"></i>
          </td>
        </tr>
        <tr data-option="music">
          <td
            className={
              activeItemInMenu === 2 ? "active table-item" : "table-item"
            }
          >
            Music<i className="fas fa-chevron-right"></i>
          </td>
        </tr>
        <tr data-option="games">
          <td
            className={
              activeItemInMenu === 3 ? "active table-item" : "table-item"
            }
          >
            Games<i className="fas fa-chevron-right"></i>
          </td>
        </tr>
        <tr data-option="settings">
          <td
            className={
              activeItemInMenu === 4 ? "active table-item" : "table-item"
            }
          >
            Settings<i className="fas fa-chevron-right"></i>
          </td>
        </tr>
      </tbody>
    </table>
  );
}

export default SideMenu;
