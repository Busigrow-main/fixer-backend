# Graph Report - fixer-backend-erp  (2026-12-23)

## Corpus Check
- 431 files · ~263,378 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 7, .example 3, .conf 1)

## Summary
- 4472 nodes · 13193 edges · 213 communities (115 shown, 98 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 622 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5e430325`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- hiring-admin.service.ts
- @nestjs/mongoose
- mongoose
- people.service.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- AppliancesController
- HiringAdminService
- shop.spec.ts
- appliance.dto.ts
- bookings.service.ts
- settlement.ts
- technician-schedule.ts
- fixxer-code.ts
- leads.service.ts
- CreateRateCardDto
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- BookingDocument
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- UsersService
- elasticsearch
- TechnicianOnboardingController
- bill-email.service.ts
- PartOrdersService
- CreateCheckoutDto
- JobCompletionService
- RecordSettlementPaymentDto
- settlement.ts
- TechnicianAuthService
- CasePromiseController
- build-shop-api-docx.py
- scripts
- Param
- StaffController
- elasticsearch
- compilerOptions
- AuthService
- case-desk.service.ts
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
- shop.spec.ts
- dotenv
- seed-spare-parts-v2.js
- TechnicianScheduleService
- Prop
- TechnicianEngineService
- seed-spare-parts.js
- MoneyService
- .decideCard
- StockService
- PartOrdersController
- app.controller.ts
- seed-appliances.ts
- seed.js
- ref_mongodb
- TechnicianDashboardController
- .populateBookingDetail
- PayService
- seed-performance-test-data.ts
- admin.service.ts
- ops-queue.service.ts
- Request
- VisitsController
- HiringService
- PublishShiftDto
- job-sheet-defaults.ts
- @nestjs/schedule
- .recordPayment
- service-performance-summary.schema.ts
- OffersService
- jest
- SettlementsController
- erp.service.ts
- pay-terms.service.ts
- fix-spare-part-unit-prices.js
- AuthController
- eslint.config.mjs
- auth.service.ts
- TechnicianProfileController
- case-promise.schema.ts
- part-order.schema.ts
- @nestjs/schedule
- .update
- nest-cli.json
- seed-services.js
- seed-appliances.js
- EarningsService
- auth.controller.ts
- settlements.service.spec.ts
- .buildQuote
- offers.service.ts
- SubmitFeedbackDto
- TechnicianScheduleService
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
- PeopleController
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- FeedbackService
- UpdateFeedbackFollowUpDto
- UpdateOpsPendingWorkDto
- CasePromiseService
- CaseDeskService
- wishlist.dto.ts
- .rescheduleSlot
- SignDayDto
- .generateInvoiceData
- BookingsController
- ShopPartHelpQueryDto
- SparePartsController
- OtpService
- hiring.spec.ts
- .bulkUpload
- EmailPreviewController
- image-urls.ts
- ApiBody
- UpdateOpsSettingsDto
- SettingsDto
- GoogleLoginGuard
- Prop
- seed-admin.js
- seed-allowed-pincodes.ts
- FeedbackController
- bookings.controller.ts
- feedback.service.ts
- PeopleService
- SettlementStatus
- SettlementPaymentStatus

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 193 edges
2. `@nestjs/mongoose` - 183 edges
3. `mongoose` - 183 edges
4. `Roles()` - 113 edges
5. `BookingsService` - 91 edges
6. `BookingDocument` - 68 edges
7. `Booking` - 66 edges
8. `CurrentTechnician` - 65 edges
9. `AdminController` - 62 edges
10. `@nestjs/swagger` - 62 edges

## Surprising Connections (you probably didn't know these)
- `HiringSettings` --references--> `FormSettings`  [EXTRACTED]
  src/hiring/application.schema.ts → src/hiring/hiring.form.ts
- `HiringAdminController` --references--> `Roles()`  [EXTRACTED]
  src/hiring/hiring.controller.ts → src/auth/decorators/roles.decorator.ts
- `SettingsDto` --references--> `FormSettings`  [EXTRACTED]
  src/hiring/hiring.dto.ts → src/hiring/hiring.form.ts
- `TechniciansController` --references--> `Roles()`  [EXTRACTED]
  src/technicians/technicians.controller.ts → src/auth/decorators/roles.decorator.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts

## Import Cycles
- None detected.

## Communities (213 total, 98 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.14
Nodes (3): parseServiceDay(), toSlot(), Roles()

### Community 1 - "hiring-admin.service.ts"
Cohesion: 0.07
Nodes (39): ApplicationDocument, DOCUMENTS, HiringSettingsDocument, HiringSettingsSchema, REJECT_REASONS, STAGES, TechnicianApplication, TechnicianApplicationSchema (+31 more)

### Community 3 - "@nestjs/mongoose"
Cohesion: 0.06
Nodes (50): mongodb-memory-server, @nestjs/mongoose, @nestjs/testing, AdminModule, AppModule, AuthModule, BookingsModule, AdditionalChargeSchema (+42 more)

### Community 4 - "mongoose"
Cohesion: 0.04
Nodes (44): bcrypt, Branch, BranchDocument, BranchSchema, OnboardingAnalyticsService, NotificationDispatchService, OnboardingProgressHelper, OnboardingStatusResponse (+36 more)

### Community 5 - "people.service.ts"
Cohesion: 0.10
Nodes (20): PUNCHES, ShadowPayRunEarnings, ShadowPayRunRow, Availability, AvailabilityDocument, AvailabilitySchema, AvailabilityWindow, AvailabilityWindowSchema (+12 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.06
Nodes (29): mongoose, BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, VERIFIED_GST_BY_CATEGORY (+21 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.05
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.04
Nodes (61): author, description, devDependencies, dotenv@^17.4.2, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0 (+53 more)

### Community 9 - "AppliancesController"
Cohesion: 0.14
Nodes (3): AppliancesController, AppliancesService, ApplianceResponseDto

### Community 10 - "HiringAdminService"
Cohesion: 0.12
Nodes (3): HiringAdminService, HiringAdminController, RejectDto

### Community 11 - "shop.spec.ts"
Cohesion: 0.15
Nodes (20): InstallationOption, ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema, applianceToShopCard() (+12 more)

### Community 12 - "appliance.dto.ts"
Cohesion: 0.12
Nodes (27): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+19 more)

### Community 13 - "bookings.service.ts"
Cohesion: 0.05
Nodes (23): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, BookingChangeEventInput, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS (+15 more)

### Community 14 - "settlement.ts"
Cohesion: 0.15
Nodes (23): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+15 more)

### Community 15 - "technician-schedule.ts"
Cohesion: 0.12
Nodes (25): TERMINAL_BOOKING_STATUSES, cascade(), formatServiceTime(), freeSlots(), holdingWindowsSorted(), holdsSlot(), isMovable(), nextAvailableHourlySlot() (+17 more)

### Community 16 - "fixxer-code.ts"
Cohesion: 0.23
Nodes (7): passport-jwt@^4.0.1, passport-jwt, JwtStrategy, assertFixxerCodeConfigured(), jwtSecret(), setupSwagger(), bootstrap()

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "CreateRateCardDto"
Cohesion: 0.14
Nodes (9): CreatePayRequestDto, CreateRateCardDto, DecideDto, DisputeEarningDto, PayTermsDto, ProposeAmountDto, PAY_MODES, PayMode (+1 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.11
Nodes (34): activeJobQuery(), assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob() (+26 more)

### Community 20 - "TechnicianPartRequestsService"
Cohesion: 0.07
Nodes (4): TechnicianPartRequestsController, TechnicianPartRequestOperationDto, AdminPartRequestsController, TechnicianPartRequestsService

### Community 23 - "@nestjs/swagger"
Cohesion: 0.13
Nodes (18): @nestjs/common, @nestjs/core, @nestjs/passport, @nestjs/swagger, ROLES_KEY, BRANCH_SCOPE_KEY, BranchScopeGuard, RECORDS (+10 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (27): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+19 more)

### Community 25 - "BookingDocument"
Cohesion: 0.06
Nodes (33): partsFromVisits(), BookingDocument, SparePart, SparePartDocument, SparePartSchema, resolveTechnicianId(), JobSheetSaveBody, PART_INVENTORY_TRANSACTION_TYPES (+25 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.11
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, axios@^1.16.1, @azure/communication-email@^1.1.0, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0 (+29 more)

### Community 29 - "UsersService"
Cohesion: 0.14
Nodes (4): TokenService, UserDocument, isDuplicateKey(), UsersService

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "bill-email.service.ts"
Cohesion: 0.07
Nodes (35): RFC-2047, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService, encodeAddress(), encodeHeader() (+27 more)

### Community 33 - "PartOrdersService"
Cohesion: 0.11
Nodes (5): isShopInvoicePosted(), isShopOrderCancellable(), PartOrdersService, PartOrder, PartOrderDocument

### Community 34 - "CreateCheckoutDto"
Cohesion: 0.11
Nodes (5): CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto, InstallationController, ShopMaintenanceGuard

### Community 35 - "JobCompletionService"
Cohesion: 0.16
Nodes (3): JobCompletionController, JobCompletionService, presentCompletionBooking()

### Community 36 - "RecordSettlementPaymentDto"
Cohesion: 0.16
Nodes (26): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, STOCK_UPLOAD_JSON (+18 more)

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

### Community 47 - "case-desk.service.ts"
Cohesion: 0.05
Nodes (45): CasePromise, CasePromiseDocument, JobRow, percentile(), DeskCaller, FIELD_NAMES, OPS_OWNER, SETTLEMENT_STEP (+37 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.14
Nodes (19): SEED_JSON, buildSkuIndex(), loadSeedProducts(), slugForSku(), AcStockType, AcStockUploadFile, AcStockUploadItem, CloudinaryManifest (+11 more)

### Community 49 - "appliance.schema.ts"
Cohesion: 0.07
Nodes (27): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesModule, Appliance, ApplianceDocument (+19 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.12
Nodes (21): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+13 more)

### Community 52 - "CartController"
Cohesion: 0.11
Nodes (4): CartController, cartLineId(), CartService, ShopCartDocument

### Community 53 - "checkout.service.ts"
Cohesion: 0.15
Nodes (8): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 54 - "TechniciansService"
Cohesion: 0.06
Nodes (5): liveJobQuery(), RejectApplicationDto, TechniciansController, build(), TechniciansService

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.12
Nodes (12): paymentWebhookSecret(), webhookSecretMatches(), CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard, JobCompletionBodyDto, MapSerialDto (+4 more)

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
Cohesion: 0.16
Nodes (13): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+5 more)

### Community 62 - "create-part-order.dto.ts"
Cohesion: 0.13
Nodes (7): plainText(), sanitizeContact(), tidy(), ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto

### Community 63 - "RecordSettlementPaymentDto"
Cohesion: 0.16
Nodes (10): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+2 more)

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 66 - "pay.service.ts"
Cohesion: 0.09
Nodes (31): supertest, PayRequestSchema, RateCard, PerformanceSummaryModule, ACTIVE_BOOKING_STATUSES, DateWindow, PerformanceSummaryGenerationStatus, COMPLETED (+23 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.07
Nodes (11): GstModule, PartOrdersModule, PartOrderSchema, ServiceablePincodesModule, SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema (+3 more)

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.20
Nodes (18): downloadImage(), extFromUrl(), IMAGE_EXT, isImageFile(), listImageFiles(), normalizeImageUrl(), sleep(), skuImageDir() (+10 more)

### Community 72 - "shop.spec.ts"
Cohesion: 0.12
Nodes (6): CreateServiceablePincodeDto, UpdateServiceablePincodeDto, ServiceablePincode, ServiceablePincodeDocument, ServiceablePincodeSchema, ServiceablePincodesService

### Community 73 - "dotenv"
Cohesion: 0.13
Nodes (8): serviceablePincodes, dotenv, main(), MappingEntry, parseArgs(), PlanRow, validateEntry(), NON_OCCUPYING

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "TechnicianScheduleService"
Cohesion: 0.20
Nodes (19): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_GST_PERCENT (+11 more)

### Community 76 - "Prop"
Cohesion: 0.25
Nodes (13): AdditionalCharge, AddressData, BookingChangeHistoryEntry, GpsLocation, InvoiceData, InvoiceLineSnapshot, JobCompletionData, JobDetails (+5 more)

### Community 77 - "TechnicianEngineService"
Cohesion: 0.08
Nodes (9): revMatch(), TechnicianEngineService, toHttp(), buildJobsService(), buildProfile(), buildService(), presentTechnicianBooking(), TechnicianJobsService (+1 more)

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "MoneyService"
Cohesion: 0.05
Nodes (19): MoneyController, toPaise(), AcceptHandoverDto, CountHandoverDto, IgnoreBankLineDto, ImportBankLinesDto, MatchBankLineDto, OpenHandoverDto (+11 more)

### Community 81 - "StockService"
Cohesion: 0.06
Nodes (18): AdminRequest, StockController, ApproveDto, ClearQuarantineDto, ConsumableDto, CountDto, CreatePurchaseOrderDto, JobExpenseDto (+10 more)

### Community 84 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildHighlights(), buildProduct(), buildTechnicalDescription(), calcPrice(), coolingBtu(), DATA_JSON (+14 more)

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 92 - "ops-queue.service.ts"
Cohesion: 0.09
Nodes (13): OpsQueueScheduler, formatAge(), NEXT_ACTION, OpsOverdueRow, OpsPendingReason, OpsQueueService, REASON_PRIORITY, OpsSettingsService (+5 more)

### Community 93 - "Request"
Cohesion: 0.13
Nodes (8): AuthenticatedAdmin, businessDate(), isDuplicateKeyError(), parseBusinessDate(), previousBusinessDate(), SettlementsService, TERMINAL_SETTLEMENT_STATUSES, windowForBusinessDate()

### Community 95 - "HiringService"
Cohesion: 0.15
Nodes (5): HiringController, Application, FormSettings, isStep(), HiringService

### Community 96 - "PublishShiftDto"
Cohesion: 0.13
Nodes (8): AdminPunchDto, CorrectTimesheetDto, DeclareAvailabilityDto, PublishShiftDto, PUNCH_TYPES, ReasonedDto, RejectPunchDto, WindowDto

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.33
Nodes (8): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), VISIT_CATEGORY

### Community 98 - "@nestjs/schedule"
Cohesion: 0.23
Nodes (11): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType (+3 more)

### Community 100 - "service-performance-summary.schema.ts"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.09
Nodes (3): AdminOffersController, OffersController, OffersService

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 104 - "erp.service.ts"
Cohesion: 0.17
Nodes (11): branchFilter(), assertValidCalendarDate(), isValidCalendarDate(), ErpService, formatIstHm(), istDayRange(), assertNotInPast(), assertValidSlot() (+3 more)

### Community 105 - "pay-terms.service.ts"
Cohesion: 0.12
Nodes (8): money(), PayTermsService, PayRequest, PayRequestDocument, PayTerms, PayTermsDocument, TimesheetDocument, SettlementsModule

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 109 - "auth.service.ts"
Cohesion: 0.14
Nodes (6): @nestjs/jwt@^11.0.2, @nestjs/jwt, EmailOtpService, EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema

### Community 111 - "case-promise.schema.ts"
Cohesion: 0.20
Nodes (14): OWNER_ROLES, StaffRole, CasePromiseQueryDto, CreateCasePromiseDto, LogContactDto, UpdateCasePromiseDto, CASE_PROMISE_STATUSES, CASE_PROMISE_TYPES (+6 more)

### Community 112 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 113 - "@nestjs/schedule"
Cohesion: 0.21
Nodes (4): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryScheduler, SettlementScheduler

### Community 114 - ".update"
Cohesion: 0.08
Nodes (3): TechnicianOnboardingService, TechnicianVerificationController, TechnicianVerificationService

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 120 - "auth.controller.ts"
Cohesion: 0.21
Nodes (9): AuthTokenResponseDto, ChangePasswordDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto (+1 more)

### Community 121 - "settlements.service.spec.ts"
Cohesion: 0.11
Nodes (22): CollectedPayment, BankLine, BankLineDocument, BankLineMatch, BankLineMatchSchema, BankLineSchema, CASH_HANDOVER_STATUSES, CashHandover (+14 more)

### Community 123 - "offers.service.ts"
Cohesion: 0.15
Nodes (10): OffersModule, OfferInput, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience, OfferDocument, OfferSchema (+2 more)

### Community 125 - "TechnicianScheduleService"
Cohesion: 0.27
Nodes (4): ScheduledJob, offRota(), TechnicianScheduleService, SlotWindow

### Community 127 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 135 - "BranchReportService"
Cohesion: 0.26
Nodes (4): BranchReportService, eitherForm(), istStart(), paise()

### Community 138 - "fixxer-code.ts"
Cohesion: 0.11
Nodes (13): sealCode(), decryptFixxerCode(), encryptionKey(), FixxerCodeFields, fixxerCodeKey(), fixxerCodesMatch(), issueFixxerCode(), SECRET_FIELDS (+5 more)

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 156 - "CaseDeskService"
Cohesion: 0.29
Nodes (4): CaseDeskService, dayLabel(), plain(), readable()

### Community 157 - "wishlist.dto.ts"
Cohesion: 0.27
Nodes (4): AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto

### Community 158 - ".rescheduleSlot"
Cohesion: 0.42
Nodes (3): describeSlotClash(), SlotCheck, slotCheckHasClash()

### Community 163 - "SparePartsController"
Cohesion: 0.05
Nodes (6): SearchService, CreateSparePartDto, SparePartsQueryDto, SparePartsController, literalSearchRegex(), TechnicianSparePartsController

### Community 167 - "hiring.spec.ts"
Cohesion: 0.33
Nodes (4): Method, NAMES, StepName, STEPS

### Community 170 - "image-urls.ts"
Cohesion: 0.60
Nodes (5): filterAndRankImageUrls(), imageContentKey(), isProductImageUrl(), isRejectedImageUrl(), upscaleMarketplaceImageUrl()

### Community 171 - "ApiBody"
Cohesion: 0.40
Nodes (3): @nestjs/elasticsearch, SearchModule, PARTS_INDEX

### Community 175 - "Prop"
Cohesion: 0.60
Nodes (3): ServicePerformanceBreakdown, ServicePerformanceMetricBreakdown, TechnicianPerformanceBreakdown

### Community 182 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 200 - "bookings.controller.ts"
Cohesion: 0.47
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 202 - "feedback.service.ts"
Cohesion: 0.20
Nodes (8): FeedbackModule, FEEDBACK_ELIGIBLE_STATUSES, FeedbackFollowUp, FeedbackFollowUpDocument, FeedbackFollowUpSchema, Feedback, FeedbackDocument, FeedbackSchema

### Community 203 - "PeopleService"
Cohesion: 0.13
Nodes (5): istDayRange(), PeopleService, workedMinutes(), ClockEventType, serviceDayKey()

### Community 233 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 236 - "SettlementPaymentStatus"
Cohesion: 0.40
Nodes (5): SettlementPaymentStatus, FAILED, NOT_INITIATED, PENDING, SUCCESS

## Knowledge Gaps
- **34 isolated node(s):** `CLAIMED`, `FINALIZED`, `RELEASED`, `FIXXER_LOCKED`, `CONTACTED` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1275 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **98 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/swagger` to `hiring-admin.service.ts`, `@nestjs/mongoose`, `mongoose`, `people.service.ts`, `spare-parts.service.ts`, `package.json`, `shop.spec.ts`, `bookings.service.ts`, `technician-schedule.ts`, `fixxer-code.ts`, `leads.service.ts`, `technician-engine.ts`, `admin.controller.ts`, `BookingDocument`, `dependencies`, `bill-email.service.ts`, `CreateCheckoutDto`, `settlement.ts`, `hiring.spec.ts`, `ApiBody`, `case-desk.service.ts`, `appliance.schema.ts`, `checkout.service.ts`, `technician-jobs.controller.ts`, `pay.service.ts`, `shop.module.ts`, `shop.spec.ts`, `feedback.service.ts`, `TechnicianScheduleService`, `TechnicianEngineService`, `StockService`, `app.controller.ts`, `ops-queue.service.ts`, `Request`, `erp.service.ts`, `pay-terms.service.ts`, `auth.service.ts`, `case-promise.schema.ts`, `@nestjs/schedule`, `auth.controller.ts`, `settlements.service.spec.ts`, `offers.service.ts`?**
  _High betweenness centrality (0.148) - this node is a cross-community bridge._
- **What connects `CLAIMED`, `FINALIZED`, `RELEASED` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.14082503556187767 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `AdminController` to `ShopPartHelpController`, `AppliancesController`, `HiringAdminService`, `PeopleController`, `leads.service.ts`, `TechnicianPartRequestsService`, `TechnicianPlatformAdminController`, `@nestjs/swagger`, `admin.controller.ts`, `CustomerAppliancesService`, `SparePartsController`, `CasePromiseController`, `EmailPreviewController`, `Param`, `StaffController`, `TechniciansService`, `BranchScopedRequest`, `PerformanceSummaryController`, `ServicesService`, `OpsController`, `FeedbackController`, `MoneyService`, `.decideCard`, `StockService`, `VisitsController`, `OffersService`, `SettlementsController`, `SubmitFeedbackDto`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `hiring-admin.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0707070707070707 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `spare-parts.service.ts` to `hiring-admin.service.ts`, `@nestjs/mongoose`, `mongoose`, `people.service.ts`, `package.json`, `shop.spec.ts`, `bookings.service.ts`, `settlement.ts`, `technician-schedule.ts`, `leads.service.ts`, `CreateRateCardDto`, `@nestjs/swagger`, `BookingDocument`, `dependencies`, `bill-email.service.ts`, `hiring.spec.ts`, `case-desk.service.ts`, `appliance.schema.ts`, `checkout.service.ts`, `seed-admin.js`, `TechniciansService`, `seed-allowed-pincodes.ts`, `seed-5000-parts.js`, `pay.service.ts`, `shop.module.ts`, `shop.spec.ts`, `dotenv`, `seed-spare-parts-v2.js`, `feedback.service.ts`, `TechnicianScheduleService`, `TechnicianEngineService`, `seed-spare-parts.js`, `seed-appliances.ts`, `seed.js`, `ops-queue.service.ts`, `Request`, `erp.service.ts`, `pay-terms.service.ts`, `fix-spare-part-unit-prices.js`, `auth.service.ts`, `case-promise.schema.ts`, `part-order.schema.ts`, `seed-services.js`, `seed-appliances.js`, `settlements.service.spec.ts`, `offers.service.ts`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `@nestjs/mongoose` be split into smaller, more focused modules?**
  _Cohesion score 0.0568870523415978 - nodes in this community are weakly interconnected._