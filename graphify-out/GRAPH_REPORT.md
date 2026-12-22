# Graph Report - fixer-backend-erp  (2026-12-22)

## Corpus Check
- 421 files · ~255,950 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 7, .example 3, .conf 1)

## Summary
- 4330 nodes · 12753 edges · 217 communities (115 shown, 102 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 604 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9f491b68`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- StockService
- bookings.service.ts
- mongoose
- case-desk.service.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- AppliancesController
- StockController
- shop.spec.ts
- appliance.dto.ts
- BookingsService
- settlement.ts
- erp.service.ts
- fixxer-code.ts
- leads.service.ts
- CreateRateCardDto
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- erp.module.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- UsersService
- elasticsearch
- TechnicianOnboardingController
- bill-email.service.ts
- PartOrdersService
- .buildQuote
- JobCompletionService
- RecordSettlementPaymentDto
- settlement.ts
- TechnicianAuthService
- CasePromiseController
- build-shop-api-docx.py
- scripts
- StaffController
- elasticsearch
- compilerOptions
- AuthService
- branch-report.service.ts
- upload-to-cloudinary.ts
- appliance.schema.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- checkout.service.ts
- TechniciansService
- technician-jobs.controller.ts
- BranchScopedRequest
- PerformanceSummaryController
- ServicesService
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- create-part-order.dto.ts
- RecordSettlementPaymentDto
- JobSheetService
- steps
- pay.service.ts
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- OpsController
- NotificationsController
- UpdateServiceablePincodeDto
- dotenv
- seed-spare-parts-v2.js
- TechnicianScheduleService
- booking.schema.ts
- TechnicianEngineService
- seed-spare-parts.js
- MoneyService
- .decideCard
- stock.dto.ts
- PartOrdersController
- app.controller.ts
- seed-appliances.ts
- seed.js
- ref_mongodb
- TechnicianDashboardController
- CartService
- PayService
- seed-performance-test-data.ts
- admin.service.ts
- ops-queue.service.ts
- Request
- VisitsController
- TechnicianSparePartsController
- TechnicianPartRequestOperationDto
- job-sheet-defaults.ts
- @nestjs/schedule
- branch-scope.guard.ts
- service-performance-summary.schema.ts
- OffersService
- jest
- booking-change-history.ts
- appliance-types.ts
- SparePartsController
- fix-spare-part-unit-prices.js
- MoneyService
- eslint.config.mjs
- TechnicianPartRequestsController
- TechnicianProfileController
- case-promise.schema.ts
- part-order.schema.ts
- @nestjs/schedule
- .update
- nest-cli.json
- seed-services.js
- seed-appliances.js
- EarningsService
- JobDispatchService
- settlements.service.spec.ts
- .buildQuote
- InstallationController
- staff.service.ts
- fixxer-autodeploy.sh
- AddCartItemDto
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- BranchReportService
- fixxer-code.ts
- quality-checks.sh
- AdminPartRequestsController
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- TechnicianVerificationService
- TechnicianAdminService
- UpdateOpsPendingWorkDto
- EarningsService
- OpsSettingsService
- branchFilter
- cart.schema.ts
- SignDayDto
- purchase-order.schema.ts
- BookingsController
- booking-slot-shift.scheduler.ts
- shop-part-help.schema.ts
- .bulkUpload
- EmailPreviewController
- ops-settings.service.ts
- ApiBody
- UpdateOpsSettingsDto
- SparePartsService
- Prop
- ClockEvent
- seed-admin.js
- overrides
- seed-allowed-pincodes.ts
- FeedbackService
- bookings.controller.ts
- feedback.service.ts
- PeopleService
- VisitsService
- SettlementStatus
- CreateSparePartDto
- SettlementPaymentStatus

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 188 edges
2. `mongoose` - 179 edges
3. `@nestjs/mongoose` - 178 edges
4. `Roles()` - 111 edges
5. `BookingsService` - 91 edges
6. `BookingDocument` - 68 edges
7. `Booking` - 66 edges
8. `CurrentTechnician` - 65 edges
9. `AdminController` - 62 edges
10. `@nestjs/swagger` - 61 edges

## Surprising Connections (you probably didn't know these)
- `computeInvoiceTotals()` --calls--> `breakdownInvoice()`  [EXTRACTED]
  src/part-orders/part-orders.service.ts → src/gst/gst.engine.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `TechnicianPlatformAdminController` --references--> `Roles()`  [EXTRACTED]
  src/technician-platform/admin/technician-platform-admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `makeService()` --calls--> `AdminService`  [EXTRACTED]
  src/admin/admin.service.spec.ts → src/admin/admin.service.ts
- `TechnicianJobsController` --references--> `RequireActiveTechnician()`  [EXTRACTED]
  src/technician-platform/jobs/technician-jobs.controller.ts → src/technician-platform/common/require-active.decorator.ts

## Import Cycles
- None detected.

## Communities (217 total, 102 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.16
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 1 - "StockService"
Cohesion: 0.16
Nodes (5): isDuplicate(), objectId(), paise(), shareFreight(), StockService

### Community 3 - "bookings.service.ts"
Cohesion: 0.10
Nodes (29): mongodb-memory-server, @nestjs/mongoose, @nestjs/testing, ApplianceDocument, ApplianceSchema, AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION (+21 more)

### Community 4 - "mongoose"
Cohesion: 0.03
Nodes (50): mongoose, CasePromiseSchema, Availability, AvailabilitySchema, AvailabilityWindow, AvailabilityWindowSchema, CLOCK_EVENT_TYPES, ClockEventSchema (+42 more)

### Community 5 - "case-desk.service.ts"
Cohesion: 0.06
Nodes (28): CasePromiseDocument, CaseDeskService, dayLabel(), DeskCaller, FIELD_NAMES, OPS_OWNER, plain(), readable() (+20 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.10
Nodes (22): BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, VERIFIED_GST_BY_CATEGORY, ApplianceType (+14 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.05
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (56): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, mongodb-memory-server@^11.2.0 (+48 more)

### Community 9 - "AppliancesController"
Cohesion: 0.10
Nodes (4): AppliancesController, AppliancesService, ApplianceResponseDto, ShopService

### Community 11 - "shop.spec.ts"
Cohesion: 0.23
Nodes (14): InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES, money() (+6 more)

### Community 12 - "appliance.dto.ts"
Cohesion: 0.23
Nodes (16): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+8 more)

### Community 13 - "BookingsService"
Cohesion: 0.07
Nodes (13): BookingAuditContext, BookingChangeEventInput, BookingsService, getServiceNow(), isTechOccupyingStatus(), describeSlotClash(), formatServiceTime(), isFixxerStaff() (+5 more)

### Community 14 - "settlement.ts"
Cohesion: 0.16
Nodes (21): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+13 more)

### Community 15 - "erp.service.ts"
Cohesion: 0.07
Nodes (42): branchFilter(), assertValidCalendarDate(), isValidCalendarDate(), ErpService, formatIstHm(), istDayRange(), PUNCHES, ShadowPayRunEarnings (+34 more)

### Community 16 - "fixxer-code.ts"
Cohesion: 0.23
Nodes (7): passport-jwt@^4.0.1, passport-jwt, JwtStrategy, assertFixxerCodeConfigured(), jwtSecret(), setupSwagger(), bootstrap()

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "CreateRateCardDto"
Cohesion: 0.18
Nodes (7): CreatePayRequestDto, CreateRateCardDto, DecideDto, DisputeEarningDto, PayMonthDto, PayTermsDto, ProposeAmountDto

### Community 19 - "technician-engine.ts"
Cohesion: 0.09
Nodes (40): activeJobQuery(), assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob() (+32 more)

### Community 22 - "class-validator"
Cohesion: 0.07
Nodes (10): class-transformer, class-validator, PUNCH_TYPES, RejectPunchDto, AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto (+2 more)

### Community 23 - "@nestjs/swagger"
Cohesion: 0.14
Nodes (19): @nestjs/common, @nestjs/core, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, BRANCH_SCOPE_KEY, BranchScopeGuard (+11 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.11
Nodes (27): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+19 more)

### Community 25 - "erp.module.ts"
Cohesion: 0.05
Nodes (49): AdminModule, AuthModule, BookingsModule, CasePromiseModule, CustomerAppliancesModule, CustomerAppliance, CustomerApplianceDocument, CustomerApplianceSchema (+41 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.06
Nodes (35): dependencies, axios@^1.16.1, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4 (+27 more)

### Community 29 - "UsersService"
Cohesion: 0.06
Nodes (15): bcrypt, @nestjs/jwt, AppModule, EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema, TechnicianAuthService, OtpService (+7 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 31 - "TechnicianOnboardingController"
Cohesion: 0.18
Nodes (3): paymentWebhookSecret(), webhookSecretMatches(), TechnicianOnboardingController

### Community 32 - "bill-email.service.ts"
Cohesion: 0.06
Nodes (38): RFC-2047, @azure/communication-email@^1.1.0, @azure/communication-email, AzureEmailService, EmailOtpService, buildMimeMessage(), EmailAttachment, EmailMessage (+30 more)

### Community 33 - "PartOrdersService"
Cohesion: 0.12
Nodes (5): isShopInvoicePosted(), isShopOrderCancellable(), PartOrdersService, PartOrder, PartOrderDocument

### Community 34 - ".buildQuote"
Cohesion: 0.12
Nodes (4): CheckoutController, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 36 - "RecordSettlementPaymentDto"
Cohesion: 0.14
Nodes (27): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, STOCK_UPLOAD_JSON (+19 more)

### Community 37 - "settlement.ts"
Cohesion: 0.12
Nodes (4): GstController, GstBreakdownDto, GstExtractDto, GstLineDto

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 43 - "StaffController"
Cohesion: 0.08
Nodes (6): StaffController, CreateBranchDto, CreateStaffDto, SetPasswordDto, StaffAccessDto, StaffService

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 46 - "AuthService"
Cohesion: 0.08
Nodes (12): AuthController, AuthService, AuthTokenResponseDto, ChangePasswordDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto (+4 more)

### Community 47 - "branch-report.service.ts"
Cohesion: 0.11
Nodes (21): JobRow, DaySignoff, DaySignoffDocument, DaySignoffSchema, JobExpense, JobExpenseDocument, JobExpenseSchema, STOCK_ENTRY_KINDS (+13 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.15
Nodes (20): isImageFile(), listImageFiles(), SEED_JSON, buildSkuIndex(), loadSeedProducts(), slugForSku(), AcStockType, AcStockUploadFile (+12 more)

### Community 49 - "appliance.schema.ts"
Cohesion: 0.09
Nodes (19): Appliance, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec, Highlight, PerformanceSpecs (+11 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.12
Nodes (21): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+13 more)

### Community 53 - "checkout.service.ts"
Cohesion: 0.14
Nodes (8): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.12
Nodes (10): CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard, JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto (+2 more)

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.08
Nodes (8): PerformanceSummaryController, PerformanceSummaryQueryDto, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService, previousBusinessDate(), windowForBusinessDate()

### Community 58 - "ServicesService"
Cohesion: 0.10
Nodes (4): CreateServiceDto, ServiceSubCategoryDto, ServicesController, ServicesService

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.17
Nodes (13): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+5 more)

### Community 62 - "create-part-order.dto.ts"
Cohesion: 0.14
Nodes (4): ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto

### Community 63 - "RecordSettlementPaymentDto"
Cohesion: 0.16
Nodes (10): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+2 more)

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 66 - "pay.service.ts"
Cohesion: 0.08
Nodes (39): supertest, MoneyModule, PayTermsService, PayRequest, PayRequestDocument, PayRequestSchema, PerformanceSummaryModule, ACTIVE_BOOKING_STATUSES (+31 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.09
Nodes (9): AppliancesModule, OffersModule, SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopController, ShopMaintenanceGuard (+1 more)

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.18
Nodes (21): downloadImage(), extFromUrl(), IMAGE_EXT, normalizeImageUrl(), sleep(), filterAndRankImageUrls(), imageContentKey(), isProductImageUrl() (+13 more)

### Community 73 - "dotenv"
Cohesion: 0.12
Nodes (9): dotenv@^17.4.2, serviceablePincodes, dotenv, main(), MappingEntry, parseArgs(), PlanRow, validateEntry() (+1 more)

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "TechnicianScheduleService"
Cohesion: 0.23
Nodes (15): inclusiveInvoiceBreakdown(), applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC (+7 more)

### Community 76 - "booking.schema.ts"
Cohesion: 0.09
Nodes (29): AdditionalCharge, AdditionalChargeSchema, AddressData, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntry, BookingChangeHistoryEntrySchema, GpsLocation (+21 more)

### Community 77 - "TechnicianEngineService"
Cohesion: 0.08
Nodes (9): TechnicianEngineService, toHttp(), categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories(), buildJobsService(), buildService(), presentTechnicianBooking() (+1 more)

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "MoneyService"
Cohesion: 0.06
Nodes (15): MoneyController, toPaise(), AcceptHandoverDto, CountHandoverDto, IgnoreBankLineDto, ImportBankLinesDto, MatchBankLineDto, OpenHandoverDto (+7 more)

### Community 81 - "stock.dto.ts"
Cohesion: 0.20
Nodes (11): ClearQuarantineDto, ConsumableDto, CountDto, CreatePurchaseOrderDto, JobExpenseDto, MoveDto, PurchaseLineDto, ReceiveGoodsDto (+3 more)

### Community 84 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildHighlights(), buildProduct(), buildTechnicalDescription(), calcPrice(), coolingBtu(), DATA_JSON (+14 more)

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 88 - "CartService"
Cohesion: 0.24
Nodes (3): cartLineId(), CartService, ShopCartDocument

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 92 - "ops-queue.service.ts"
Cohesion: 0.15
Nodes (9): OPS_PENDING_REASONS, OpsQueueScheduler, formatAge(), NEXT_ACTION, OpsOverdueRow, OpsPendingReason, OpsQueueService, REASON_PRIORITY (+1 more)

### Community 93 - "Request"
Cohesion: 0.10
Nodes (7): SettlementsController, businessDate(), isDuplicateKeyError(), parseBusinessDate(), previousBusinessDate(), SettlementsService, windowForBusinessDate()

### Community 96 - "TechnicianPartRequestOperationDto"
Cohesion: 0.28
Nodes (9): CashReceiptDto, AdminCreatePartRequestDto, CreateTechnicianPartRequestDto, TechnicianPartRequestHandoverDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto (+1 more)

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.33
Nodes (8): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), VISIT_CATEGORY

### Community 98 - "@nestjs/schedule"
Cohesion: 0.22
Nodes (10): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType, InvoiceSupplyType (+2 more)

### Community 99 - "branch-scope.guard.ts"
Cohesion: 0.23
Nodes (3): PaymentMethod, JobCompletionService, presentCompletionBooking()

### Community 100 - "service-performance-summary.schema.ts"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.06
Nodes (11): AdminOffersController, OffersController, OfferInput, OffersService, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience (+3 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking-change-history.ts"
Cohesion: 0.24
Nodes (7): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS

### Community 104 - "appliance-types.ts"
Cohesion: 0.40
Nodes (5): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory()

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 107 - "MoneyService"
Cohesion: 0.21
Nodes (3): MoneyService, objectId(), rupees()

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 110 - "TechnicianProfileController"
Cohesion: 0.12
Nodes (3): buildProfile(), TechnicianProfileController, TechnicianProfileService

### Community 111 - "case-promise.schema.ts"
Cohesion: 0.20
Nodes (15): OWNER_ROLES, StaffRole, CasePromiseQueryDto, CreateCasePromiseDto, LogContactDto, UpdateCasePromiseDto, CASE_PROMISE_STATUSES, CASE_PROMISE_TYPES (+7 more)

### Community 112 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 113 - "@nestjs/schedule"
Cohesion: 0.19
Nodes (4): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryScheduler, SettlementScheduler

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 120 - "JobDispatchService"
Cohesion: 0.14
Nodes (3): DispatchEscalationScheduler, JobDispatchService, build()

### Community 121 - "settlements.service.spec.ts"
Cohesion: 0.10
Nodes (23): CollectedPayment, BankLine, BankLineDocument, BankLineMatch, BankLineMatchSchema, BankLineSchema, BankMatchKind, CASH_HANDOVER_STATUSES (+15 more)

### Community 125 - "staff.service.ts"
Cohesion: 0.24
Nodes (4): Branch, BranchDocument, BranchSchema, StaffModule

### Community 127 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 135 - "BranchReportService"
Cohesion: 0.21
Nodes (5): BranchReportService, eitherForm(), istStart(), paise(), percentile()

### Community 138 - "fixxer-code.ts"
Cohesion: 0.31
Nodes (9): sealCode(), decryptFixxerCode(), encryptionKey(), FixxerCodeFields, fixxerCodeKey(), fixxerCodesMatch(), issueFixxerCode(), SECRET_FIELDS (+1 more)

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 158 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

### Community 160 - "purchase-order.schema.ts"
Cohesion: 0.33
Nodes (6): GoodsReceipt, GoodsReceiptSchema, PurchaseLine, PurchaseLineSchema, PurchaseOrder, PurchaseOrderSchema

### Community 164 - "shop-part-help.schema.ts"
Cohesion: 0.33
Nodes (3): ShopPartHelpRequest, ShopPartHelpRequestDocument, ShopPartHelpRequestSchema

### Community 168 - ".bulkUpload"
Cohesion: 0.11
Nodes (3): csv, excelCellValue(), CreateServiceablePincodeDto

### Community 170 - "ops-settings.service.ts"
Cohesion: 0.39
Nodes (4): DEFAULT_OPS_THRESHOLDS, OPS_SETTINGS_KEY, OpsSettings, OpsSettingsDocument

### Community 171 - "ApiBody"
Cohesion: 0.33
Nodes (4): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX

### Community 173 - "SparePartsService"
Cohesion: 0.27
Nodes (8): plainText(), sanitizeContact(), GstPriceMode, GstSupplyType, computeInvoiceTotals(), CreatePartOrderOptions, CUSTOMER_CANCELLABLE, USER_PUBLIC_POPULATE

### Community 175 - "Prop"
Cohesion: 0.60
Nodes (3): ServicePerformanceBreakdown, ServicePerformanceMetricBreakdown, TechnicianPerformanceBreakdown

### Community 182 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 184 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 199 - "FeedbackService"
Cohesion: 0.06
Nodes (4): FeedbackFollowUpQueryDto, SubmitFeedbackDto, FeedbackController, FeedbackService

### Community 200 - "bookings.controller.ts"
Cohesion: 0.47
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 202 - "feedback.service.ts"
Cohesion: 0.11
Nodes (10): UpdateFeedbackFollowUpDto, FeedbackModule, FEEDBACK_ELIGIBLE_STATUSES, FEEDBACK_FOLLOW_UP_STATUSES, FeedbackFollowUp, FeedbackFollowUpDocument, FeedbackFollowUpSchema, Feedback (+2 more)

### Community 203 - "PeopleService"
Cohesion: 0.05
Nodes (11): PeopleController, AdminPunchDto, CorrectTimesheetDto, DeclareAvailabilityDto, PublishShiftDto, ReasonedDto, WindowDto, istDayRange() (+3 more)

### Community 213 - "VisitsService"
Cohesion: 0.07
Nodes (4): partsFromVisits(), SparePartUsageDocument, VisitsService, WarrantiesService

### Community 233 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 236 - "SettlementPaymentStatus"
Cohesion: 0.40
Nodes (5): SettlementPaymentStatus, FAILED, NOT_INITIATED, PENDING, SUCCESS

## Knowledge Gaps
- **34 isolated node(s):** `COMPLETED`, `FAILED`, `PREPARING`, `FIXXER_LOCKED`, `FAILED` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1244 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **102 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/swagger` to `bookings.service.ts`, `mongoose`, `case-desk.service.ts`, `spare-parts.service.ts`, `package.json`, `shop.spec.ts`, `appliance.dto.ts`, `erp.service.ts`, `fixxer-code.ts`, `leads.service.ts`, `technician-engine.ts`, `admin.controller.ts`, `erp.module.ts`, `dependencies`, `UsersService`, `bill-email.service.ts`, `booking-slot-shift.scheduler.ts`, `settlement.ts`, `ops-settings.service.ts`, `ApiBody`, `SparePartsService`, `AuthService`, `branch-report.service.ts`, `technician-jobs.controller.ts`, `pay.service.ts`, `shop.module.ts`, `feedback.service.ts`, `booking.schema.ts`, `TechnicianEngineService`, `app.controller.ts`, `admin.service.ts`, `ops-queue.service.ts`, `OffersService`, `case-promise.schema.ts`, `@nestjs/schedule`, `JobDispatchService`, `settlements.service.spec.ts`, `staff.service.ts`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **What connects `COMPLETED`, `FAILED`, `PREPARING` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09848484848484848 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `mongoose` to `bookings.service.ts`, `case-desk.service.ts`, `spare-parts.service.ts`, `package.json`, `shop.spec.ts`, `appliance.dto.ts`, `settlement.ts`, `erp.service.ts`, `leads.service.ts`, `@nestjs/swagger`, `erp.module.ts`, `dependencies`, `UsersService`, `cart.schema.ts`, `bill-email.service.ts`, `purchase-order.schema.ts`, `shop-part-help.schema.ts`, `ops-settings.service.ts`, `SparePartsService`, `branch-report.service.ts`, `appliance.schema.ts`, `checkout.service.ts`, `seed-admin.js`, `seed-allowed-pincodes.ts`, `seed-5000-parts.js`, `pay.service.ts`, `shop.module.ts`, `dotenv`, `seed-spare-parts-v2.js`, `feedback.service.ts`, `booking.schema.ts`, `TechnicianEngineService`, `seed-spare-parts.js`, `seed-appliances.ts`, `seed.js`, `VisitsService`, `ops-queue.service.ts`, `OffersService`, `booking-change-history.ts`, `fix-spare-part-unit-prices.js`, `case-promise.schema.ts`, `part-order.schema.ts`, `seed-services.js`, `seed-appliances.js`, `JobDispatchService`, `settlements.service.spec.ts`, `staff.service.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `mongoose` be split into smaller, more focused modules?**
  _Cohesion score 0.03226488945308368 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `@nestjs/swagger` to `AdminController`, `ShopPartHelpController`, `AppliancesController`, `StockController`, `AdminPartRequestsController`, `leads.service.ts`, `TechnicianPlatformAdminController`, `admin.controller.ts`, `CustomerAppliancesService`, `ApiBearerAuth`, `CasePromiseController`, `.bulkUpload`, `EmailPreviewController`, `Param`, `StaffController`, `TechniciansService`, `BranchScopedRequest`, `PerformanceSummaryController`, `ServicesService`, `OpsController`, `FeedbackService`, `PeopleService`, `MoneyService`, `.decideCard`, `PayService`, `Request`, `VisitsController`, `OffersService`, `Get`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `case-desk.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05587808417997097 - nodes in this community are weakly interconnected._