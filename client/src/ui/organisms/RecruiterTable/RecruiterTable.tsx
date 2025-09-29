// src/ui/organisms/RecruiterTable/RecruiterTable.tsx
import { createColumnHelper, flexRender, getCoreRowModel, useReactTable, getFilteredRowModel, getSortedRowModel, type SortingState, type ColumnFiltersState, type VisibilityState } from "@tanstack/react-table";
import { Table, Badge, Button, Form, Row, Col, Offcanvas } from "react-bootstrap";
import { FaEdit, FaTrash, FaEnvelope, FaMapMarkerAlt, FaIndustry, FaBuilding, FaSearch, FaFilter, FaTimes, FaSort, FaSortUp, FaSortDown, FaColumns, FaPhone, FaMobile, FaBriefcase } from "react-icons/fa";
import { type Recruiter } from "../../../types/recruiter";
import { useState, useMemo } from "react";
import { SearchBar } from "../../molecules/SearchBar/SearchBar";
import { FilterPanel } from "../../molecules/FilterPanel/FilterPanel";
import { ColumnToggle } from "../../molecules/ColumnSettings/ColumnToggle";
import { IconButton } from "../../atoms/Button/IconButton";
import { TableActionButton } from "../../atoms/Button/TableActionButton";
import { IconBadge } from "../../atoms/Badge/IconBadge";

const columnHelper = createColumnHelper<Recruiter>();

export const RecruiterTable = ({
  recruiters,
  onEdit,
  onDelete,
}: {
  recruiters: Recruiter[];
  onEdit: (r: Recruiter) => void;
  onDelete: (id: number) => void;
}) => {
  const [globalFilter, setGlobalFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showColumnSettings, setShowColumnSettings] = useState(false);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    companyName: true,
    name: true,
    primaryEmail: true,
    secondaryEmail: true,
    phoneNumber: true,
    mobileNumber: true,
    industry: true,
    location: true,
    jobRoles: true,
  });

  // Get unique values for dropdown filters
  const uniqueIndustries = useMemo(() => 
    Array.from(new Set(recruiters.map(r => r.industry).filter(Boolean))),
    [recruiters]
  );

  const uniqueLocations = useMemo(() => 
    Array.from(new Set(recruiters.map(r => r.location).filter(Boolean))),
    [recruiters]
  );

  const clearAllFilters = () => {
    setGlobalFilter("");
    setColumnFilters([]);
    setSorting([]);
  };

  const getColumnFilterValue = (columnId: string) => {
    return columnFilters.find(f => f.id === columnId)?.value as string || "";
  };

  const setColumnFilterValue = (columnId: string, value: string) => {
    setColumnFilters(prev => {
      const filtered = prev.filter(f => f.id !== columnId);
      if (value) {
        return [...filtered, { id: columnId, value }];
      }
      return filtered;
    });
  };

  const toggleColumnVisibility = (columnId: string) => {
    setColumnVisibility(prev => ({
      ...prev,
      [columnId]: !prev[columnId]
    }));
  };

  const showAllColumns = () => {
    setColumnVisibility({
      companyName: true,
      name: true,
      primaryEmail: true,
      secondaryEmail: true,
      phoneNumber: true,
      mobileNumber: true,
      industry: true,
      location: true,
      jobRoles: true,
    });
  };

  const hideAllColumns = () => {
    setColumnVisibility({
      companyName: false,
      name: false,
      primaryEmail: false,
      secondaryEmail: false,
      phoneNumber: false,
      mobileNumber: false,
      industry: false,
      location: false,
      jobRoles: false,
    });
  };

  const columns = [
    columnHelper.accessor("companyName", { 
      header: "Company",
      cell: ({ getValue }) => (
        <div className="d-flex align-items-center gap-2">
          <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px', minWidth: '36px' }}>
            <FaBuilding className="text-primary" size={14} />
          </div>
          <span className="fw-semibold text-dark">{getValue()}</span>
        </div>
      ),
      filterFn: "includesString",
    }),
    columnHelper.accessor("name", { 
      header: "HR Contact",
      cell: ({ getValue }) => (
        <span className="text-dark">{getValue()}</span>
      ),
      filterFn: "includesString",
    }),
    columnHelper.accessor("primaryEmail", { 
      header: "Primary Email",
      cell: ({ getValue }) => (
        <div className="d-flex align-items-center gap-2">
          <FaEnvelope className="text-muted" size={12} />
          <a href={`mailto:${getValue()}`} className="text-decoration-none text-primary small">
            {getValue()}
          </a>
        </div>
      ),
      filterFn: "includesString",
    }),
    columnHelper.accessor("secondaryEmail", { 
      header: "Secondary Email",
      cell: ({ getValue }) => {
        const email = getValue();
        return email ? (
          <div className="d-flex align-items-center gap-2">
            <FaEnvelope className="text-muted" size={12} />
            <a href={`mailto:${email}`} className="text-decoration-none text-primary small">
              {email}
            </a>
          </div>
        ) : (
          <span className="text-muted small">—</span>
        );
      },
      filterFn: "includesString",
    }),
    columnHelper.accessor("phoneNumber", { 
      header: "Phone Number",
      cell: ({ getValue }) => {
        const phone = getValue();
        return phone ? (
          <div className="d-flex align-items-center gap-2">
            <FaPhone className="text-muted" size={12} />
            <a href={`tel:${phone}`} className="text-decoration-none text-dark small">
              {phone}
            </a>
          </div>
        ) : (
          <span className="text-muted small">—</span>
        );
      },
      filterFn: "includesString",
    }),
    columnHelper.accessor("mobileNumber", { 
      header: "Mobile Number",
      cell: ({ getValue }) => {
        const mobile = getValue();
        return mobile ? (
          <div className="d-flex align-items-center gap-2">
            <FaMobile className="text-muted" size={12} />
            <a href={`tel:${mobile}`} className="text-decoration-none text-dark small">
              {mobile}
            </a>
          </div>
        ) : (
          <span className="text-muted small">—</span>
        );
      },
      filterFn: "includesString",
    }),
    columnHelper.accessor("industry", { 
      header: "Industry",
      cell: ({ getValue }) => (
        <IconBadge icon={<FaIndustry size={10} />}>
          {getValue()}
        </IconBadge>
      ),
      filterFn: "equalsString",
    }),
    columnHelper.accessor("location", { 
      header: "Location",
      cell: ({ getValue }) => (
        <div className="d-flex align-items-center gap-2 text-muted small">
          <FaMapMarkerAlt size={12} />
          {getValue()}
        </div>
      ),
      filterFn: "includesString",
    }),
    columnHelper.accessor("jobRoles", { 
      header: "Job Roles",
      cell: ({ getValue }) => (
        <div className="d-flex align-items-center gap-2">
          <FaBriefcase className="text-muted" size={12} />
          <span className="text-dark small">{getValue()}</span>
        </div>
      ),
      filterFn: "includesString",
    }),
    columnHelper.display({
      id: "actions",
      header: () => <div className="text-center">Actions</div>,
      cell: ({ row }) => (
        <div className="d-flex gap-2 justify-content-center">
          <TableActionButton
            icon={<FaEdit size={12} />}
            onClick={() => onEdit(row.original)}
          >
            Edit
          </TableActionButton>
          <TableActionButton
            icon={<FaTrash size={12} />}
            variant="outline-danger"
            onClick={() => {
              if (window.confirm(`Are you sure you want to delete ${row.original.name}?`)) {
                onDelete(row.original.id);
              }
            }}
          >
            Delete
          </TableActionButton>
        </div>
      ),
      enableSorting: false,
    }),
  ];

  const table = useReactTable({
    data: recruiters,
    columns,
    state: {
      globalFilter,
      sorting,
      columnFilters,
      columnVisibility,
    },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    globalFilterFn: "includesString",
  });

  const activeFiltersCount = columnFilters.length + (globalFilter ? 1 : 0);
  const visibleColumnsCount = Object.values(columnVisibility).filter(Boolean).length;

  if (recruiters.length === 0) {
    return (
      <div className="bg-white rounded shadow-sm p-5 text-center">
        <div className="mb-3">
          <FaBuilding className="text-muted" size={48} />
        </div>
        <h5 className="text-muted mb-2">No recruiters yet</h5>
        <p className="text-muted small mb-0">Click "Add Recruiter" to get started</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded shadow-sm overflow-hidden">
        {/* Search and Filter Bar */}
        <div className="p-3 bg-light border-bottom">
          <Row className="g-2 align-items-center">
            <Col md={6}>
              <SearchBar
                value={globalFilter}
                onChange={setGlobalFilter}
              />
            </Col>
            <Col md={6} className="d-flex gap-2 justify-content-md-end">
              <IconButton
                variant={showColumnSettings ? "success" : "outline-success"}
                onClick={() => setShowColumnSettings(!showColumnSettings)}
                icon={<FaColumns size={12} />}
                className="px-3"
              >
                Columns
                <Badge bg="light" text="success" className="ms-1">
                  {visibleColumnsCount}
                </Badge>
              </IconButton>
              <IconButton
                variant={showFilters ? "primary" : "outline-primary"}
                onClick={() => setShowFilters(!showFilters)}
                icon={<FaFilter size={12} />}
                className="px-3"
              >
                Filters
                {activeFiltersCount > 0 && (
                  <Badge bg="light" text="primary" className="ms-1">
                    {activeFiltersCount}
                  </Badge>
                )}
              </IconButton>
              {activeFiltersCount > 0 && (
                <IconButton
                  variant="outline-secondary"
                  onClick={clearAllFilters}
                  icon={<FaTimes size={12} />}
                  className="px-3"
                >
                  Clear All
                </IconButton>
              )}
            </Col>
          </Row>
        </div>

        {/* Results Info */}
        <div className="px-3 py-2 bg-light border-bottom">
          <small className="text-muted">
            Showing <strong>{table.getFilteredRowModel().rows.length}</strong> of <strong>{recruiters.length}</strong> recruiters
            {' • '}
            <strong>{visibleColumnsCount}</strong> columns visible
          </small>
        </div>

        {/* Table */}
        <div className="table-responsive">
          <Table hover className="mb-0">
            <thead className="bg-light border-bottom">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th 
                      key={header.id} 
                      className="py-3 px-3 text-secondary fw-semibold small text-uppercase"
                      style={{ borderBottom: '2px solid #dee2e6', cursor: header.column.getCanSort() ? 'pointer' : 'default', whiteSpace: 'nowrap' }}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <div className="d-flex align-items-center gap-2">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {header.column.getCanSort() && (
                          <span>
                            {header.column.getIsSorted() === "asc" ? (
                              <FaSortUp className="text-primary" />
                            ) : header.column.getIsSorted() === "desc" ? (
                              <FaSortDown className="text-primary" />
                            ) : (
                              <FaSort className="text-muted opacity-50" />
                            )}
                          </span>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getFilteredRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className="text-center py-5">
                    <FaSearch className="text-muted mb-2" size={32} />
                    <p className="text-muted mb-0">No recruiters match your search criteria</p>
                    <Button 
                      variant="link" 
                      size="sm" 
                      onClick={clearAllFilters}
                      className="mt-2"
                    >
                      Clear filters
                    </Button>
                  </td>
                </tr>
              ) : (
                table.getFilteredRowModel().rows.map((row, index) => (
                  <tr 
                    key={row.id}
                    className="align-middle"
                    style={{ 
                      backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8f9fa',
                      transition: 'background-color 0.2s'
                    }}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="py-3 px-3">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>
      </div>

      {/* Column Settings Sidebar */}
      <Offcanvas show={showColumnSettings} onHide={() => setShowColumnSettings(false)} placement="end">
        <Offcanvas.Header closeButton className="border-bottom bg-light">
          <Offcanvas.Title className="d-flex align-items-center gap-2">
            <FaColumns className="text-success" />
            <span>Customize Columns</span>
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <div className="mb-4">
            <p className="text-muted small mb-3">
              Select which columns you want to display in the table. Changes apply immediately.
            </p>
            <div className="d-flex gap-2 mb-4">
              <Button 
                variant="outline-success" 
                size="sm" 
                onClick={showAllColumns}
                className="flex-fill"
              >
                Show All
              </Button>
              <Button 
                variant="outline-secondary" 
                size="sm" 
                onClick={hideAllColumns}
                className="flex-fill"
              >
                Hide All
              </Button>
            </div>
          </div>

          <div className="d-flex flex-column gap-3">
            <ColumnToggle
              id="col-companyName"
              label={
                <div className="d-flex align-items-center gap-2">
                  <FaBuilding className="text-muted" size={14} />
                  <span className="fw-semibold">Company Name</span>
                </div>
              }
              checked={columnVisibility.companyName ?? true}
              onChange={() => toggleColumnVisibility("companyName")}
            />

            <ColumnToggle
              id="col-name"
              label={<span className="fw-semibold">HR Contact Name</span>}
              checked={columnVisibility.name ?? true}
              onChange={() => toggleColumnVisibility("name")}
            />

            <ColumnToggle
              id="col-primaryEmail"
              label={
                <div className="d-flex align-items-center gap-2">
                  <FaEnvelope className="text-muted" size={14} />
                  <span className="fw-semibold">Primary Email</span>
                </div>
              }
              checked={columnVisibility.primaryEmail ?? true}
              onChange={() => toggleColumnVisibility("primaryEmail")}
            />

            <ColumnToggle
              id="col-secondaryEmail"
              label={
                <div className="d-flex align-items-center gap-2">
                  <FaEnvelope className="text-muted" size={14} />
                  <span className="fw-semibold">Secondary Email</span>
                </div>
              }
              checked={columnVisibility.secondaryEmail ?? true}
              onChange={() => toggleColumnVisibility("secondaryEmail")}
            />

            <ColumnToggle
              id="col-phoneNumber"
              label={
                <div className="d-flex align-items-center gap-2">
                  <FaPhone className="text-muted" size={14} />
                  <span className="fw-semibold">Phone Number</span>
                </div>
              }
              checked={columnVisibility.phoneNumber ?? true}
              onChange={() => toggleColumnVisibility("phoneNumber")}
            />

            <ColumnToggle
              id="col-mobileNumber"
              label={
                <div className="d-flex align-items-center gap-2">
                  <FaMobile className="text-muted" size={14} />
                  <span className="fw-semibold">Mobile Number</span>
                </div>
              }
              checked={columnVisibility.mobileNumber ?? true}
              onChange={() => toggleColumnVisibility("mobileNumber")}
            />

            <ColumnToggle
              id="col-industry"
              label={
                <div className="d-flex align-items-center gap-2">
                  <FaIndustry className="text-muted" size={14} />
                  <span className="fw-semibold">Industry</span>
                </div>
              }
              checked={columnVisibility.industry ?? true}
              onChange={() => toggleColumnVisibility("industry")}
            />

            <ColumnToggle
              id="col-location"
              label={
                <div className="d-flex align-items-center gap-2">
                  <FaMapMarkerAlt className="text-muted" size={14} />
                  <span className="fw-semibold">Location</span>
                </div>
              }
              checked={columnVisibility.location ?? true}
              onChange={() => toggleColumnVisibility("location")}
            />

            <ColumnToggle
              id="col-jobRoles"
              label={
                <div className="d-flex align-items-center gap-2">
                  <FaBriefcase className="text-muted" size={14} />
                  <span className="fw-semibold">Job Roles</span>
                </div>
              }
              checked={columnVisibility.jobRoles ?? true}
              onChange={() => toggleColumnVisibility("jobRoles")}
            />
          </div>

          <div className="mt-4 pt-3 border-top">
            <small className="text-muted">
              <strong>{visibleColumnsCount}</strong> of <strong>9</strong> columns visible
            </small>
          </div>
        </Offcanvas.Body>
      </Offcanvas>

      {/* Filter Sidebar */}
      <Offcanvas show={showFilters} onHide={() => setShowFilters(false)} placement="end">
        <Offcanvas.Header closeButton className="border-bottom">
          <Offcanvas.Title className="d-flex align-items-center gap-2">
            <FaFilter className="text-primary" />
            <span>Filter Recruiters</span>
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <div className="d-flex flex-column gap-4">
            <FilterPanel
              label="Industry"
              icon={<FaIndustry className="text-primary" />}
              value={getColumnFilterValue("industry")}
              options={uniqueIndustries}
              onChange={(value) => setColumnFilterValue("industry", value)}
              onClear={() => setColumnFilterValue("industry", "")}
            />

            <FilterPanel
              label="Location"
              icon={<FaMapMarkerAlt className="text-primary" />}
              value={getColumnFilterValue("location")}
              options={uniqueLocations}
              onChange={(value) => setColumnFilterValue("location", value)}
              onClear={() => setColumnFilterValue("location", "")}
            />

            {columnFilters.length > 0 && (
              <div className="mt-3">
                <IconButton
                  variant="outline-secondary"
                  onClick={clearAllFilters}
                  icon={<FaTimes />}
                  className="w-100"
                >
                  Clear All Filters
                </IconButton>
              </div>
            )}
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};