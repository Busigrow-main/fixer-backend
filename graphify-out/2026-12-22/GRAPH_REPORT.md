# Graph Report - fixer-backend  (2026-12-18)

## Corpus Check
- 382 files · ~225,545 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 6, .example 3, .conf 1)

## Summary
- 3724 nodes · 10339 edges · 245 communities (105 shown, 140 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 517 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5706f269`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- bookings.service.ts
- technician-platform.module.ts
- people.module.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- AppliancesController
- app.module.ts
- shop.spec.ts
- appliance.dto.ts
- BookingsService
- settlement.ts
- technician-schedule.ts
- auth.module.ts
- leads.service.ts
- technician-jobs.controller.ts
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- visits.service.ts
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
- ops-queue.service.ts
- GstBreakdownDto
- TechnicianAuthService
- CasePromiseController
- build-shop-api-docx.py
- scripts
- Param
- admin.module.ts
- elasticsearch
- compilerOptions
- AuthService
- EmailService
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- checkout.service.ts
- .update
- technician-jobs.controller.ts
- Query
- PerformanceSummaryController
- appliance.schema.ts
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- create-part-order.dto.ts
- wishlist.dto.ts
- JobSheetService
- steps
- performance-summary.service.ts
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- OpsController
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- gst.service.ts
- booking.schema.ts
- TechnicianJobsService
- seed-spare-parts.js
- Prop
- email.service.ts
- settlements.controller.ts
- PartOrdersController
- app.controller.ts
- fixxer-code.ts
- seed.js
- ref_mongodb
- TechnicianDashboardController
- CartService
- auth.controller.ts
- seed-performance-test-data.ts
- admin.service.ts
- ServicesService
- SettlementsController
- VisitsController
- TechnicianSparePartsController
- TechnicianPartRequestOperationDto
- job-sheet-defaults.ts
- inclusive-invoice.ts
- JobCompletionService
- UpdateOrderBillDto
- OffersService
- jest
- booking-change-history.ts
- AppliancesService
- SparePartsController
- fix-spare-part-unit-prices.js
- SparePartsService
- eslint.config.mjs
- TechnicianPartRequestsController
- TechnicianProfileController
- part-order.schema.ts
- SettlementsService
- UpdateOpsPendingWorkDto
- nest-cli.json
- seed-services.js
- seed-appliances.js
- EarningsService
- erp.service.ts
- .assignTechnician
- InstallationController
- fixxer-autodeploy.sh
- AddCartItemDto
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- quality-checks.sh
- assertValidCalendarDate
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- TechnicianVerificationService
- TechniciansController
- SearchService
- CreateCheckoutDto
- BookingsController
- .getHome
- ApiOperation
- .bulkUpload
- EmailPreviewController
- ops-settings.service.ts
- search.module.ts
- OpsSettingsService
- part-orders.service.ts
- TechnicianEngineService
- image-urls.ts
- seed-admin.js
- overrides
- constants.ts
- seed-allowed-pincodes.ts
- FeedbackController
- bookings.controller.ts
- service-performance-summary.schema.ts
- .claimJob
- ErpController
- SettlementStatus
- CreateSparePartDto
- SettlementPaymentStatus

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 171 edges
2. `mongoose` - 153 edges
3. `@nestjs/mongoose` - 150 edges
4. `BookingsService` - 90 edges
5. `CurrentTechnician` - 62 edges
6. `BookingDocument` - 60 edges
7. `Roles()` - 59 edges
8. `Booking` - 58 edges
9. `AdminController` - 58 edges
10. `@nestjs/swagger` - 55 edges

## Surprising Connections (you probably didn't know these)
- `computeInvoiceTotals()` --calls--> `breakdownInvoice()`  [EXTRACTED]
  src/part-orders/part-orders.service.ts → src/gst/gst.engine.ts
- `PeopleController` --references--> `Roles()`  [EXTRACTED]
  src/people/people.controller.ts → src/auth/decorators/roles.decorator.ts
- `istDayRange()` --calls--> `serviceDayKey()`  [EXTRACTED]
  src/people/people.service.ts → src/technician-engine/technician-schedule.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `TechnicianPlatformAdminController` --references--> `Roles()`  [EXTRACTED]
  src/technician-platform/admin/technician-platform-admin.controller.ts → src/auth/decorators/roles.decorator.ts

## Import Cycles
- None detected.

## Communities (245 total, 140 thin omitted)

### Community 3 - "bookings.service.ts"
Cohesion: 0.10
Nodes (29): mongodb-memory-server, mongoose, @nestjs/testing, AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES (+21 more)

### Community 4 - "technician-platform.module.ts"
Cohesion: 0.04
Nodes (34): AuthModule, activeJobQuery(), liveJobQuery(), TechnicianEngineModule, OnboardingAnalyticsService, OnboardingProgressHelper, OnboardingStatusResponse, AllowedPincode (+26 more)

### Community 5 - "people.module.ts"
Cohesion: 0.09
Nodes (24): istDayRange(), PeopleService, ShadowPayRunEarnings, ShadowPayRunRow, Availability, AvailabilityDocument, AvailabilitySchema, AvailabilityWindow (+16 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.08
Nodes (30): @nestjs/mongoose, PartOrdersModule, PartOrderSchema, BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed() (+22 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.05
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (56): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, mongodb-memory-server@^11.2.0 (+48 more)

### Community 10 - "app.module.ts"
Cohesion: 0.06
Nodes (20): AdminModule, AppModule, BookingSlotShiftScheduler, BookingsModule, CasePromiseModule, CustomerAppliancesModule, ErpModule, FeedbackModule (+12 more)

### Community 11 - "shop.spec.ts"
Cohesion: 0.14
Nodes (21): cartLineId(), InstallationOption, ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema (+13 more)

### Community 12 - "appliance.dto.ts"
Cohesion: 0.15
Nodes (23): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+15 more)

### Community 13 - "BookingsService"
Cohesion: 0.08
Nodes (5): BookingAuditContext, BookingsService, getServiceNow(), isFixxerStaff(), collectPartsFromVisits()

### Community 14 - "settlement.ts"
Cohesion: 0.16
Nodes (21): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+13 more)

### Community 15 - "technician-schedule.ts"
Cohesion: 0.08
Nodes (30): assertNotInPast(), assertValidSlot(), cascade(), formatServiceTime(), freeSlots(), holdingWindowsSorted(), holdsSlot(), isMovable() (+22 more)

### Community 16 - "auth.module.ts"
Cohesion: 0.16
Nodes (5): QuickLoginRateLimitGuard, EmailOtpSession, EmailOtpSessionSchema, JwtStrategy, jwtSecret()

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "technician-jobs.controller.ts"
Cohesion: 0.24
Nodes (5): PaymentMethodDto, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 19 - "technician-engine.ts"
Cohesion: 0.14
Nodes (26): assertAssignableTechnician(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob(), assertCanEditJobSheet(), assertCanMarkArrival() (+18 more)

### Community 22 - "class-validator"
Cohesion: 0.07
Nodes (8): class-transformer, class-validator, UpdateOpsSettingsDto, ShopPartHelpQueryDto, SHOP_PART_HELP_STATUSES, ShopPartHelpRequest, ShopPartHelpRequestDocument, ShopPartHelpRequestSchema

### Community 23 - "@nestjs/swagger"
Cohesion: 0.26
Nodes (9): @nestjs/common, @nestjs/core, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH (+1 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "visits.service.ts"
Cohesion: 0.07
Nodes (25): resolveTechnicianId(), PART_INVENTORY_TRANSACTION_TYPES, PartInventoryTransaction, PartInventoryTransactionDocument, PartInventoryTransactionSchema, PartInventoryTransactionType, SparePartUsage, SparePartUsageDocument (+17 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.11
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, axios@^1.16.1, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4 (+29 more)

### Community 29 - "UsersService"
Cohesion: 0.13
Nodes (7): bcrypt, @nestjs/jwt, AuthTokens, OtpSession, RefreshToken, RefreshTokenDocument, UsersService

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "bill-email.service.ts"
Cohesion: 0.14
Nodes (19): BillEmailService, buildInvoicePdf(), inr(), InvoicePdfInput, partWarrantyNote(), appBase(), BookingMailInput, buildAssignmentEmail() (+11 more)

### Community 33 - "PartOrdersService"
Cohesion: 0.16
Nodes (5): isShopInvoicePosted(), isShopOrderCancellable(), PartOrdersService, PartOrder, PartOrderDocument

### Community 36 - "ops-queue.service.ts"
Cohesion: 0.15
Nodes (9): OPS_PENDING_REASONS, OpsQueueScheduler, formatAge(), NEXT_ACTION, OpsOverdueRow, OpsPendingReason, OpsQueueService, REASON_PRIORITY (+1 more)

### Community 37 - "GstBreakdownDto"
Cohesion: 0.12
Nodes (4): GstController, GstBreakdownDto, GstExtractDto, GstLineDto

### Community 38 - "TechnicianAuthService"
Cohesion: 0.10
Nodes (5): TechnicianAuthController, TechnicianAuthService, OtpService, TokenService, OtpSessionDocument

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 43 - "admin.module.ts"
Cohesion: 0.12
Nodes (14): CustomerAppliance, CustomerApplianceDocument, CustomerApplianceSchema, FEEDBACK_ELIGIBLE_STATUSES, FEEDBACK_FOLLOW_UP_STATUSES, FeedbackFollowUp, FeedbackFollowUpDocument, FeedbackFollowUpSchema (+6 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 46 - "AuthService"
Cohesion: 0.17
Nodes (4): AuthService, LocalStrategy, UserDocument, isDuplicateKey()

### Community 47 - "EmailService"
Cohesion: 0.15
Nodes (3): EmailOtpService, EmailService, EmailOtpSessionDocument

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.10
Nodes (34): ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, SEED_JSON, STOCK_UPLOAD_JSON, VERIFY_REPORT_JSON, buildSkuIndex() (+26 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildHighlights(), buildProduct(), buildTechnicalDescription(), calcPrice(), coolingBtu(), DATA_JSON (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.12
Nodes (23): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+15 more)

### Community 53 - "checkout.service.ts"
Cohesion: 0.17
Nodes (7): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopProductType, WishlistService

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 56 - "Query"
Cohesion: 0.12
Nodes (7): BRANCH_SCOPE_KEY, branchFilter(), BranchScopedRequest, BranchScopeGuard, ErpController, ErpService, formatIstHm()

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.07
Nodes (9): PerformanceSummaryController, PerformanceSummaryQueryDto, PerformanceSummaryScheduler, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService, previousBusinessDate() (+1 more)

### Community 58 - "appliance.schema.ts"
Cohesion: 0.09
Nodes (20): Appliance, ApplianceSchema, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec, Highlight (+12 more)

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.19
Nodes (13): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+5 more)

### Community 63 - "wishlist.dto.ts"
Cohesion: 0.17
Nodes (5): AddWishlistItemDto, SoftWishlistSnapshotDto, SyncWishlistDto, WishlistItemIdParams, WishlistItemRefDto

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 66 - "performance-summary.service.ts"
Cohesion: 0.11
Nodes (31): supertest, PerformanceSummaryModule, ACTIVE_BOOKING_STATUSES, DateWindow, ServicePerformanceSummary, ServicePerformanceSummaryDocument, ServicePerformanceSummarySchema, Earning (+23 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.13
Nodes (8): AppliancesModule, SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopWishlistSchema, ShopMaintenanceGuard, ShopSettingsService

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.15
Nodes (27): getArg(), getArgNumber(), parseArgs(), downloadImage(), extFromUrl(), IMAGE_EXT, isImageFile(), listImageFiles() (+19 more)

### Community 72 - "ServiceablePincode"
Cohesion: 0.11
Nodes (3): CreateServiceablePincodeDto, UpdateServiceablePincodeDto, ServiceablePincode

### Community 73 - "dotenv"
Cohesion: 0.12
Nodes (9): dotenv@^17.4.2, serviceablePincodes, dotenv, main(), MappingEntry, parseArgs(), PlanRow, validateEntry() (+1 more)

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "gst.service.ts"
Cohesion: 0.25
Nodes (14): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_SAC (+6 more)

### Community 76 - "booking.schema.ts"
Cohesion: 0.11
Nodes (26): AdditionalCharge, AdditionalChargeSchema, AddressData, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntry, BookingChangeHistoryEntrySchema, GpsLocation (+18 more)

### Community 77 - "TechnicianJobsService"
Cohesion: 0.17
Nodes (4): assertAssignmentAccepted(), buildService(), presentTechnicianBooking(), TechnicianJobsService

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "Prop"
Cohesion: 0.18
Nodes (6): MoneyModule, MoneyService, Receipt, RECEIPT_METHODS, ReceiptDocument, ReceiptSchema

### Community 80 - "email.service.ts"
Cohesion: 0.13
Nodes (17): RFC-2047, @azure/communication-email@^1.1.0, @azure/communication-email, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, encodeAddress() (+9 more)

### Community 81 - "settlements.controller.ts"
Cohesion: 0.21
Nodes (6): AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto, RecordSettlementPaymentDto, RejectSettlementDto

### Community 84 - "fixxer-code.ts"
Cohesion: 0.23
Nodes (12): sealCode(), assertFixxerCodeConfigured(), decryptFixxerCode(), encryptionKey(), FixxerCodeFields, fixxerCodeKey(), fixxerCodesMatch(), issueFixxerCode() (+4 more)

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 89 - "auth.controller.ts"
Cohesion: 0.47
Nodes (7): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 92 - "ServicesService"
Cohesion: 0.10
Nodes (4): CreateServiceDto, ServiceSubCategoryDto, ServicesController, ServicesService

### Community 96 - "TechnicianPartRequestOperationDto"
Cohesion: 0.26
Nodes (9): CashReceiptDto, AdminCreatePartRequestDto, CreateTechnicianPartRequestDto, TechnicianPartRequestHandoverDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto (+1 more)

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.27
Nodes (9): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), partsFromVisits() (+1 more)

### Community 98 - "inclusive-invoice.ts"
Cohesion: 0.22
Nodes (11): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType (+3 more)

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.06
Nodes (13): AdminOffersController, OffersController, OffersModule, OfferInput, OffersService, Offer, OFFER_AUDIENCES, OFFER_THEMES (+5 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking-change-history.ts"
Cohesion: 0.19
Nodes (9): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, BookingChangeEventInput, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS (+1 more)

### Community 104 - "AppliancesService"
Cohesion: 0.13
Nodes (8): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesService, ApplianceResponseDto, ApplianceDocument

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 110 - "TechnicianProfileController"
Cohesion: 0.10
Nodes (4): buildJobsService(), buildProfile(), TechnicianProfileController, TechnicianProfileService

### Community 112 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 113 - "SettlementsService"
Cohesion: 0.12
Nodes (9): @nestjs/schedule@^6.1.3, @nestjs/schedule, SettlementScheduler, businessDate(), isDuplicateKeyError(), parseBusinessDate(), previousBusinessDate(), SettlementsService (+1 more)

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 121 - "erp.service.ts"
Cohesion: 0.15
Nodes (8): CASE_PROMISE_STATUSES, CASE_PROMISE_TYPES, CasePromise, CasePromiseDocument, CasePromiseSchema, istDayRange(), LIVE_JOB_STATUSES, serviceDayKey()

### Community 122 - ".assignTechnician"
Cohesion: 0.15
Nodes (5): isTechOccupyingStatus(), describeSlotClash(), SlotCheck, slotCheckHasClash(), SlotEligibility

### Community 127 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 144 - "TechnicianVerificationService"
Cohesion: 0.14
Nodes (3): TechnicianAdminService, TechnicianVerificationController, TechnicianVerificationService

### Community 159 - "CreateCheckoutDto"
Cohesion: 0.29
Nodes (3): CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 170 - "ops-settings.service.ts"
Cohesion: 0.27
Nodes (6): OpsModule, DEFAULT_OPS_THRESHOLDS, OPS_SETTINGS_KEY, OpsSettings, OpsSettingsDocument, OpsSettingsSchema

### Community 171 - "search.module.ts"
Cohesion: 0.33
Nodes (4): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX

### Community 173 - "part-orders.service.ts"
Cohesion: 0.29
Nodes (7): plainText(), sanitizeContact(), GstSupplyType, computeInvoiceTotals(), CreatePartOrderOptions, CUSTOMER_CANCELLABLE, USER_PUBLIC_POPULATE

### Community 181 - "image-urls.ts"
Cohesion: 0.60
Nodes (5): filterAndRankImageUrls(), imageContentKey(), isProductImageUrl(), isRejectedImageUrl(), upscaleMarketplaceImageUrl()

### Community 182 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 184 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 185 - "constants.ts"
Cohesion: 0.16
Nodes (11): ASSIGNMENT_STATUSES, AssignmentStatus, AVAILABILITY_STATUSES, JOB_SHEET_EDITABLE_STATUSES, JOB_STATUS_FLOW, JobSheetEditableStatus, INVENTORY_PART_COMMISSION_RATE, JOINING_FEE_AMOUNT (+3 more)

### Community 199 - "FeedbackController"
Cohesion: 0.05
Nodes (5): FeedbackFollowUpQueryDto, SubmitFeedbackDto, UpdateFeedbackFollowUpDto, FeedbackController, FeedbackService

### Community 200 - "bookings.controller.ts"
Cohesion: 0.47
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 201 - "service-performance-summary.schema.ts"
Cohesion: 0.21
Nodes (10): PerformanceSummaryGenerationStatus, COMPLETED, FAILED, PREPARING, ServicePerformanceBreakdown, ServicePerformanceBreakdownSchema, ServicePerformanceMetricBreakdown, ServicePerformanceMetricBreakdownSchema (+2 more)

### Community 202 - ".claimJob"
Cohesion: 0.29
Nodes (3): categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories()

### Community 233 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 236 - "SettlementPaymentStatus"
Cohesion: 0.40
Nodes (5): SettlementPaymentStatus, FAILED, NOT_INITIATED, PENDING, SUCCESS

## Knowledge Gaps
- **34 isolated node(s):** `DISPUTED`, `MATCHED`, `PENDING`, `APPROVED`, `CANCELLED` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1132 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **140 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `mongoose` connect `bookings.service.ts` to `technician-platform.module.ts`, `people.module.ts`, `spare-parts.service.ts`, `package.json`, `app.module.ts`, `shop.spec.ts`, `settlement.ts`, `auth.module.ts`, `leads.service.ts`, `class-validator`, `visits.service.ts`, `dependencies`, `UsersService`, `bill-email.service.ts`, `ops-queue.service.ts`, `ops-settings.service.ts`, `admin.module.ts`, `part-orders.service.ts`, `seed-appliances.ts`, `checkout.service.ts`, `seed-admin.js`, `Query`, `appliance.schema.ts`, `seed-allowed-pincodes.ts`, `seed-5000-parts.js`, `performance-summary.service.ts`, `shop.module.ts`, `dotenv`, `seed-spare-parts-v2.js`, `service-performance-summary.schema.ts`, `booking.schema.ts`, `TechnicianJobsService`, `seed-spare-parts.js`, `Prop`, `seed.js`, `OffersService`, `booking-change-history.ts`, `AppliancesService`, `fix-spare-part-unit-prices.js`, `TechnicianProfileController`, `part-order.schema.ts`, `seed-services.js`, `seed-appliances.js`, `erp.service.ts`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **What connects `DISPUTED`, `MATCHED`, `PENDING` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.12105263157894737 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/common` connect `@nestjs/swagger` to `bookings.service.ts`, `technician-platform.module.ts`, `people.module.ts`, `spare-parts.service.ts`, `package.json`, `app.module.ts`, `shop.spec.ts`, `assertValidCalendarDate`, `auth.module.ts`, `leads.service.ts`, `technician-jobs.controller.ts`, `technician-engine.ts`, `class-validator`, `admin.controller.ts`, `visits.service.ts`, `dependencies`, `UsersService`, `bill-email.service.ts`, `ops-queue.service.ts`, `ops-settings.service.ts`, `admin.module.ts`, `search.module.ts`, `part-orders.service.ts`, `AuthService`, `checkout.service.ts`, `technician-jobs.controller.ts`, `Query`, `PerformanceSummaryController`, `wishlist.dto.ts`, `performance-summary.service.ts`, `shop.module.ts`, `booking.schema.ts`, `TechnicianJobsService`, `Prop`, `email.service.ts`, `settlements.controller.ts`, `app.controller.ts`, `auth.controller.ts`, `OffersService`, `AppliancesService`, `TechnicianProfileController`, `SettlementsService`, `erp.service.ts`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09588014981273409 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `spare-parts.service.ts` to `bookings.service.ts`, `technician-platform.module.ts`, `people.module.ts`, `package.json`, `app.module.ts`, `shop.spec.ts`, `auth.module.ts`, `leads.service.ts`, `class-validator`, `@nestjs/swagger`, `visits.service.ts`, `dependencies`, `UsersService`, `bill-email.service.ts`, `ops-queue.service.ts`, `ops-settings.service.ts`, `admin.module.ts`, `part-orders.service.ts`, `checkout.service.ts`, `appliance.schema.ts`, `performance-summary.service.ts`, `shop.module.ts`, `service-performance-summary.schema.ts`, `booking.schema.ts`, `Prop`, `OffersService`, `AppliancesService`, `part-order.schema.ts`, `erp.service.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `technician-platform.module.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.037037037037037035 - nodes in this community are weakly interconnected._